# SPF Checker Web App

A simple single-page application that checks SPF (Sender Policy Framework) records for a given domain.

## How It Works
- Uses Google DNS-over-HTTPS API to fetch TXT records.
- Filters records starting with `v=spf1`.
- Highlights `include:` and `redirect=` mechanisms.

## How to Run Locally
1. Clone the repository
2. Open `index.html` in any modern browser

(No server setup required)

## Assumptions & Limitations
- DNS lookups are performed via a public DNS API since browsers cannot query DNS directly.
- SPF include expansion is visual only (does not recursively resolve includes).
- Depends on availability of Google DNS service.

## Technologies Used
- HTML
- CSS
- Vanilla JavaScript


## Application Preview

![SPF Checker Screenshot](images/demo1.png)
![SPF Checker Screenshot](images/demo2.png)
![SPF Checker Screenshot](images/demo3.png)
![SPF Checker Screenshot](images/demo4.png)
