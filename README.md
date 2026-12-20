# بصمتك – fingerprint pledge app (MLT, Galala University)

Phone page (what the QR opens): https://hassankhder406-ctrl.github.io/mlt-video/
Big screen (show on the projector/TV): https://hassankhder406-ctrl.github.io/mlt-video/#screen
Organizer dashboard (Excel + PDF): https://hassankhder406-ctrl.github.io/mlt-video/dashboard.html
Phone alerts: install the free **ntfy** app and subscribe to topic `galala-mlt-basmatak-alerts-7c41e9`
QR code maker: https://hassankhder406-ctrl.github.io/mlt-video/qr.html
Official QR files: `qr/mlt-video-qr.png` (4K) and `qr/mlt-video-qr.svg`

How it works: a visitor scans the QR, holds a finger on the screen, writes their name and picks a
health pledge. Their fingerprint joins the blue diabetes circle on the big screen, and they get a
certificate and a story card to share. No app download, no login.

Everything is in one file, `index.html`. Edit it on github.com (pencil icon → Commit changes) and the
site updates in about a minute. The QR code points at the site, so printed codes keep working.

## Where the data lives
Supabase project **basmatak** (free plan, signed in with GitHub), table `prints`
(id, name, pledge, pledge_text, created_at). Anyone can add and read prints; nobody can edit or delete
from the website. To clear test entries before the event: Supabase → Table Editor → prints → delete rows.
A database trigger sends each new print to the ntfy alerts topic.
Note: free Supabase projects pause after a week with no activity. Open the dashboard once a few days
before the event (or press "Restore" in Supabase) so it is awake.
