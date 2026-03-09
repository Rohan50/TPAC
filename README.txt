THE PHONE APP COMPANY - HTML/CSS/JS/PHP WEBSITE
================================================

QUICK START
-----------
1. Upload all files to your web hosting
2. Make sure PHP is enabled (PHP 7.4+)
3. Update email in php/submit-contact.php
4. Visit your website!

FOLDER STRUCTURE
----------------
/
├── index.html          - Homepage
├── services.html       - Services page (create from template)
├── portfolio.html      - Portfolio page (create from template)
├── process.html        - Process page (create from template)
├── contact.html        - Contact form page
├── css/
│   ├── style.css       - Main styles
│   └── contact.css     - Contact form styles
├── js/
│   ├── main.js         - Main JavaScript (theme toggle, etc)
│   └── contact.js      - Contact form handler
├── php/
│   └── submit-contact.php - Contact form backend
├── data/
│   └── inquiries.json  - Stores contact submissions
└── admin/
    └── index.php       - View inquiries (create this)

FEATURES
--------
✓ Dark/Light theme toggle
✓ Responsive mobile design
✓ Contact form with email notifications
✓ Stores submissions in JSON file
✓ Professional enterprise design
✓ Fast loading (no frameworks)
✓ Works on any PHP hosting

CONFIGURATION
-------------
1. Email Settings (php/submit-contact.php):
   Line 8: $to_email = "YOUR-EMAIL@example.com";

2. Logo (index.html, contact.html):
   - Light logo: Line ~13
   - Dark logo: Line ~13
   Update the URLs to your own logo

3. Contact Info (contact.html):
   - Update email, phone, address

4. Google Analytics (optional):
   Add before </head> tag in all HTML files

HOSTING REQUIREMENTS
--------------------
- PHP 7.4 or higher
- Write permissions on /data/ folder
- mail() function enabled (for emails)

RECOMMENDED HOSTS
-----------------
- SiteGround (from $3.99/mo)
- Bluehost (from $2.95/mo)
- HostGator (from $2.75/mo)
- Any cPanel hosting

DEPLOYMENT STEPS
----------------
1. Get hosting with PHP support
2. Upload files via FTP or File Manager
3. Set permissions: chmod 777 data/
4. Update email in php/submit-contact.php
5. Test contact form

CREATING ADMIN PANEL (Optional)
--------------------------------
Create admin/index.php:

<?php
session_start();
$password = "admin123"; // Change this!

if ($_POST['pass'] == $password) {
    $_SESSION['logged_in'] = true;
}

if (!$_SESSION['logged_in']) {
    echo '<form method="post">
        <input type="password" name="pass">
        <button>Login</button>
    </form>';
    exit;
}

$inquiries = json_decode(file_get_contents('../data/inquiries.json'), true);
foreach ($inquiries as $inquiry) {
    echo "<div style='border:1px solid #ccc; padding:20px; margin:10px;'>";
    echo "<h3>{$inquiry['name']} - {$inquiry['company']}</h3>";
    echo "<p>Email: {$inquiry['email']}</p>";
    echo "<p>Industry: {$inquiry['industry']}</p>";
    echo "<p>Message: {$inquiry['message']}</p>";
    echo "<p>Date: {$inquiry['timestamp']}</p>";
    echo "</div>";
}
?>

CUSTOMIZATION
-------------
- Colors: Edit CSS variables in css/style.css (lines 1-20)
- Fonts: Change Google Fonts link in HTML <head>
- Content: Edit HTML files directly
- Add pages: Copy index.html structure

TROUBLESHOOTING
---------------
Contact form not working?
- Check PHP is enabled
- Verify data/ folder is writable (chmod 777)
- Check email settings in php/submit-contact.php
- Look for errors in browser console (F12)

Emails not sending?
- Check mail() function is enabled on your host
- Some hosts require SMTP configuration
- Contact your hosting support

SUPPORT
-------
- HTML/CSS/JS is standard web technology
- PHP documentation: php.net
- Ask your hosting provider for PHP/email help

NEXT STEPS
----------
1. Create services.html, portfolio.html, process.html
   (Copy structure from index.html)
2. Add your real content and images
3. Set up domain name
4. Add SSL certificate (free with most hosts)
5. Submit to Google Search Console

Made with care for The Phone App Company
