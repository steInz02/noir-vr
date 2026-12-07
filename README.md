<p align="center">
  <img src="assets/images/noir-logo.svg" alt="NØIR" width="150">
</p>

<h1 align="center">NØIR — Beyond Reality</h1>

<p align="center">
  <strong>Three worlds. Infinite possibilities.</strong><br>
  A Web Programming Laboratory Activity 3 project
</p>

<p align="center">
  <img src="assets/images/hero-noir.jpg" alt="Cinematic entrance to the fictional NØIR virtual reality destination">
</p>

NØIR is a fictional premium virtual reality destination. This responsive, single-page website introduces its immersive worlds, explains what a visit could look like, and lets visitors try a simulated session reservation.

> **Academic prototype:** Reservations and access passes are demonstrations only. The website does not create real bookings or send email.

## Explore the dimensions

| Dimension | World | Experience | Maximum guests |
| --- | --- | --- | ---: |
| 001 | **The Void** | A monochromatic universe of quiet, reflective spaces and surreal geometry. | **2** |
| 002 | **Eclipse** | A celestial landscape suspended between darkness and light. | **4** |
| 003 | **Obsidian** | An advanced digital civilization shaped by monumental architecture. | **6** |

| The Void | Eclipse | Obsidian |
| --- | --- | --- |
| ![A circular portal in a dark reflective space](assets/images/dimension-void.jpg) | ![A vast eclipse above a planetary landscape](assets/images/dimension-eclipse.jpg) | ![Monumental architecture in a dark digital city](assets/images/dimension-obsidian.jpg) |

## A visit to NØIR

NØIR is designed as a physical destination people visit in person. The fictional guest journey is:

1. **Arrive and check in** at the reception terminal.
2. **Get prepared** with a short briefing and cleaned VR equipment.
3. **Enter a private chamber** and explore the selected virtual world.
4. **Return the equipment** at the sanitation station, then relax in the lounge.

The concept includes a premium reception, visitor briefing and equipment preparation area, dedicated experience rooms, private chambers, sanitation stations, and a waiting lounge.

## Try the reservation

The form asks for a guest name, email address, virtual world, date, session time, and number of guests.

- Session times: **10:00 AM, 1:00 PM, 4:00 PM, and 7:00 PM**
- The chosen world controls the maximum group size: **2**, **4**, or **6** guests.
- Required fields, email format, future dates, and positive whole-number guest counts are checked.
- If a group exceeds a world's limit, the page explains the limit and keeps the entered information in the form.
- A valid submission displays a personalized demonstration access pass with a generated code.

## Run locally

1. Download the repository ZIP and extract it, or clone the repository.
2. In Visual Studio Code, choose **File → Open Folder** and open the extracted **noir-vr** folder.
3. Open **index.html** in a browser. For automatic refresh while editing, install the **Live Server** extension and select **Go Live**.

There is no build step or package installation. The project uses HTML, CSS, and vanilla JavaScript; it has no database, backend, payment processing, or real email delivery.

## Project files

~~~text
noir-vr/
├── assets/
│   └── images/       Concept photography and dimension visuals
├── index.html        Single-page website and reservation form
├── README.md         Project overview and setup instructions
├── script.js         Reservation validation and demo access pass
└── style.css         Monochrome visual design and responsive layout
~~~

The image folder includes the entrance, exterior, reception, VR headset, experience chamber, equipment station, lounge, visitor scene, and three dimension visuals.

## Equipment and image note

The equipment visuals use modern commercial VR hardware as design references. NØIR is a fictional project and is not affiliated with or sponsored by PICO, Meta, HTC, Apple, or any hardware manufacturer. Venue and world images are concept visuals for this project.

## Publish with GitHub Pages

Keep **index.html** in the repository root. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. After the deployment finishes, use the **Visit site** link shown in Pages settings.

Expected site address: <https://steinz02.github.io/noir-vr/>

## Project links

- **Repository:** <https://github.com/steInz02/noir-vr>
- **Figma wireframe:** <https://www.figma.com/design/Ue33prcbURCaesucN3PrTC>

## Academic project

**Developer:** Earhl Nash Dumaquita  
**Program:** BS Information Technology, 2nd Year  
**School:** National University Fairview  
**Section:** IT251  
**Activity:** Web Programming Laboratory Activity 3 — “Design Your Own Interactive Request Page”

