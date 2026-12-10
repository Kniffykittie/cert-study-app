"""Upload a lesson's recorded narration to the public Supabase Storage bucket `lessons` and point its audio module there.

Run it right after generate.py:
  python3 scripts/lesson-audio/upload.py <audio-module.js> <dir with <voice>/<sceneId>-<beatIdx>.mp3> <cert>/<chapter>
e.g. python3 scripts/lesson-audio/upload.py src/data/guides/network-plus/lessons/ch-1-1-audio.js /tmp/out network-plus/1-1

Files are stored as <cert>/<chapter>/<voice>/<sceneId>-<beatIdx>-<text hash>.mp3, so a re-recorded beat gets a new name
and is never served stale from a cache (files already in the bucket are skipped). The module gets
`base` = the bucket URL and `hashed: true`, which tells LessonPlayer to add the hash to each file name.

The bucket is read-only for clients. Uploads go through a permanent, GATED policy that is shut by default
(created 2026-12-10; replaces the old create-then-drop temporary policy, so no destructive SQL is ever needed):
  policy "lesson_audio_upload_gated" on storage.objects for insert to anon
    with check (bucket_id = 'lessons' and public.lesson_upload_open())
public.lesson_upload_open() (SECURITY DEFINER) is true only while a row in private.lesson_upload_window
(no client access) has open_until in the future. To upload, open a window with ONE insert via the Supabase MCP
(a CHECK caps it at 30 minutes), then run this script; the window closes by itself:
  insert into private.lesson_upload_window (open_until) values (now() + interval '10 minutes');
  ... run this script with SUPABASE_ANON_KEY set to the project's anon (publishable) key ...
There is no need to close it early; let it expire (never DROP the policy or the function).
The session's network must allow the project's Supabase host (the cert-study-app cloud environment does).
"""
import json, os, re, subprocess, sys

PROJECT = 'https://zelxiymgbeoyfqzxlrck.supabase.co'
BUCKET = 'lessons'


def main():
    module, src_dir, prefix = sys.argv[1], sys.argv[2], sys.argv[3].strip('/')
    key = os.environ.get('SUPABASE_ANON_KEY')
    if not key:
        sys.exit('Set SUPABASE_ANON_KEY (the project anon/publishable key).')
    text = open(module).read()
    m = re.search(r'const AUDIO = (\{.*\})\n', text)
    audio = json.loads(m.group(1))
    ok = fail = 0
    for voice, beats in audio['beats'].items():
        for key_name, beat in beats.items():
            local = os.path.join(src_dir, voice, f'{key_name}.mp3')
            dest = f'{prefix}/{voice}/{key_name}-{beat["h"]}.mp3'
            head = subprocess.run(['curl', '-sS', '-o', '/dev/null', '-I', '-w', '%{http_code}',
                                   f'{PROJECT}/storage/v1/object/public/{BUCKET}/{dest}'], capture_output=True, text=True)
            if head.stdout.strip() == '200':
                ok += 1
                continue
            r = subprocess.run(['curl', '-sS', '-o', '/dev/null', '-w', '%{http_code}', '-X', 'POST',
                                f'{PROJECT}/storage/v1/object/{BUCKET}/{dest}', '-H', f'apikey: {key}',
                                '-H', f'Authorization: Bearer {key}', '-H', 'Content-Type: audio/mpeg',
                                '-H', 'Cache-Control: max-age=31536000', '--data-binary', f'@{local}'],
                               capture_output=True, text=True)
            if r.stdout.strip() == '200':
                ok += 1
            else:
                fail += 1
                print('FAIL', dest, r.stdout.strip(), r.stderr[:200])
    print(f'uploaded or already there: {ok}, failed: {fail}')
    if fail:
        sys.exit(1)
    audio['base'] = f'{PROJECT}/storage/v1/object/public/{BUCKET}/{prefix}'
    audio['hashed'] = True
    text = text[:m.start(1)] + json.dumps(audio, separators=(',', ':')) + text[m.end(1):]
    open(module, 'w').write(text)
    print('module now points at', audio['base'])


if __name__ == '__main__':
    main()
