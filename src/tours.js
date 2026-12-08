// Text for the interactive tours (see Tour.jsx). Plain ASCII only.
// target = the data-tour="..." name of the element to highlight. A step with no
// target is shown as a centered card. skipIfMissing drops the step when its
// element is not on screen.

export const KIOSK_TOUR = [
  {
    title: "Welcome to Gravitry",
    text: "This kiosk books a TODA tricycle for you and shows the official fare before you ride. Here is how it works.",
  },
  {
    target: "kiosk-request",
    title: "Start here",
    text: "Tap Request a Tricycle to begin. Your pickup point is this terminal.",
  },
  {
    target: "kiosk-line",
    title: "The line",
    text: "This bar shows how many tricycles are lined up and how many passengers are waiting. Tap it to see the order of the line.",
    skipIfMissing: true,
  },
  {
    target: "kiosk-waiting",
    title: "Who is waiting",
    text: "Tap here to see the passengers waiting for a driver. Rides are served in order.",
  },
  {
    target: "kiosk-map-toggle",
    title: "Bigger map",
    text: "Tap to hide the menu and see more of the map. Tap again to bring it back.",
  },
  {
    title: "1. Choose where you are going",
    text: "Search an address or place, drop a pin on the map, or pick one of the terminals as your drop-off.",
  },
  {
    title: "2. Check the fare",
    text: "The fare comes from the road distance and the official TODA rates. Drivers cannot charge more. Students, senior citizens and PWD pay 20% less: choose your discount, then show your ID to the driver.",
  },
  {
    title: "3. Wait for a driver",
    text: "A driver taps their NFC card on the reader to accept your ride. Passengers who are at the terminal are served first.",
  },
  {
    title: "4. Check your safety record",
    text: "The screen shows the driver's name, unit and plate number. Take a photo of it and make sure it matches the tricycle before you board.",
  },
  {
    title: "For drivers",
    text: "Tap your NFC card to join the line. When you are first in line and a passenger is waiting, tap again to accept the ride. For a discount ride, check the passenger's ID first.",
  },
  {
    title: "Need help?",
    text: "Ask the TODA staff at the terminal. Tap the ? button any time to see this guide again.",
  },
];

export const PASSENGER_GUEST_TOUR = [
  {
    title: "Welcome to Gravitry",
    text: "Book a TODA tricycle from your phone. You see the official fare first, then watch your driver arrive on the map.",
  },
  {
    target: "pax-signup",
    title: "Create an account",
    text: "Only Mary Cris Complex residents can sign up. You need a photo of a government ID, a selfie, and your Phase or Block and Lot. TODA staff check them, and you can already book while you wait.",
  },
  {
    target: "pax-login",
    title: "Already have an account?",
    text: "Log in with your username and password.",
  },
  {
    target: "pax-map-toggle",
    title: "Bigger map",
    text: "Tap to hide the menu and see more of the map. Tap again to bring it back.",
  },
  {
    title: "After you log in",
    text: "You choose a pickup point and a drop-off point, check the fare, and wait for a driver. Tap the ? button any time to see this guide again.",
  },
];

export const PASSENGER_TOUR = [
  {
    title: "Welcome to Gravitry",
    text: "Here is a quick tour of how to book a tricycle and follow your ride.",
  },
  {
    target: "pax-tabs",
    title: "Rides",
    text: "Request a Ride is where you book. My Rides shows your past trips, and you can rate the completed ones.",
    skipIfMissing: true,
  },
  {
    target: "pax-push",
    title: "Notifications",
    text: "Turn this on to get an alert when your driver accepts or arrives.",
    skipIfMissing: true,
  },
  {
    target: "pax-locate",
    title: "1. Set your pickup",
    text: "Tap Use My Current Location to be picked up where you stand.",
    skipIfMissing: true,
  },
  {
    target: "pax-search",
    title: "Or search",
    text: "Type an address or a place near you and pick it from the list.",
    skipIfMissing: true,
  },
  {
    target: "pax-pin",
    title: "Or drop a pin",
    text: "Tap here, then tap the map to place the pin exactly where you want to be picked up.",
    skipIfMissing: true,
  },
  {
    target: "pax-terminals",
    title: "Or use a terminal",
    text: "You can also choose one of the terminals as the exact point.",
    skipIfMissing: true,
  },
  {
    title: "2. Choose your drop-off",
    text: "After your pickup, choose where you are going the same way: search, drop a pin, or pick a terminal.",
  },
  {
    title: "3. Check the fare",
    text: "The fare comes from the road distance and the official TODA rates. If TODA staff approved your student, senior citizen or PWD ID, 20% off is applied automatically.",
  },
  {
    title: "4. Wait for a driver",
    text: "When a driver accepts, you see their name, unit and plate number. Check that they match the tricycle before you board, and watch your driver arrive on the map.",
  },
  {
    title: "Share your trip",
    text: "During a ride you can send a private live link to family so they can follow your trip.",
  },
  {
    title: "SOS and reports",
    text: "In an emergency tap the red SOS button. It alerts TODA staff with your location. You can also report a problem with a ride. If you are in danger, call 911.",
  },
  {
    title: "Rate your ride",
    text: "After the trip, give your driver 1 to 5 stars. It helps keep our drivers accountable.",
  },
  {
    title: "That is it!",
    text: "Tap the ? button any time to see this guide again.",
  },
];

export const DRIVER_TOUR = [
  {
    title: "Welcome, driver",
    text: "A quick tour of the Driver app: getting ride requests, accepting rides and finishing trips.",
  },
  {
    target: "driver-online",
    title: "Go online",
    text: "Switch Online to receive ride requests. Offline means no requests. The admin sees you as Active only while you are online.",
  },
  {
    target: "driver-locate",
    title: "Your location",
    text: "Tap to center the map on you. Your location is shared only so the passenger you pick up can watch you arrive.",
  },
  {
    target: "sos",
    title: "SOS and reports",
    text: "In an emergency tap SOS. TODA staff are alerted with your location. You can also report a rude passenger, a passenger who refuses to pay, an accident or a vehicle problem.",
    skipIfMissing: true,
  },
  {
    target: "driver-line",
    title: "Join the line",
    text: "When you are at a terminal, tap Pumila to join the line, and Umalis to leave it. The first tricycle in line gets the next passenger.",
    skipIfMissing: true,
  },
  {
    target: "driver-requests",
    title: "Ride requests",
    text: "Waiting passengers show up here, nearest first. Tap a card to see its pickup and drop-off on the map.",
    skipIfMissing: true,
  },
  {
    title: "Read the card",
    text: "Each card shows where the passenger is, the drop-off, the trip distance and the fare. Tap Directions to open Google Maps.",
  },
  {
    title: "Accept a ride",
    text: "Tap Accept on an app booking. Rides made at the kiosk are accepted by tapping your NFC card on the kiosk reader instead.",
  },
  {
    title: "Pick up the passenger",
    text: "Follow the line on the map to the passenger. The app marks the pickup when you are within 50 m, or tap Passenger picked up yourself.",
  },
  {
    title: "Complete the trip",
    text: "At the drop-off, tap Complete Trip. You are then available for the next ride.",
  },
  {
    target: "driver-logout",
    title: "Log out",
    text: "Log out when your shift ends. You will also be shown as off duty.",
  },
  {
    title: "That is it!",
    text: "Tap the ? button any time to see this guide again.",
  },
];

export const ADMIN_TOUR = [
  {
    title: "Welcome to the Admin Dashboard",
    text: "This is where TODA staff manage drivers, passengers, the terminal line and safety reports. Here is a quick tour.",
  },
  {
    target: "admin-stats",
    title: "At a glance",
    text: "Registered drivers, tricycle units, dispatch log entries and total users. These numbers update by themselves.",
  },
  {
    target: "admin-tabs",
    title: "Tabs",
    text: "Everything is organized in tabs. Scroll sideways to see them all. A red number means something needs your attention.",
  },
  {
    target: "admin-tab-drivers",
    title: "Drivers",
    text: "Add drivers one by one or from an Excel sheet. Set license and franchise to Valid or Expired (an expired driver cannot take trips) and link each NFC card.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-tricycles",
    title: "Tricycles",
    text: "See every unit. Rent out TODA-owned all-rounder units to drivers who have no tricycle, and renew or end rentals.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-fares",
    title: "Tariff",
    text: "The official TODA tariff. Fares are worked out from the road distance between the exact pickup and drop-off points.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-users",
    title: "Users",
    text: "All passengers and drivers. Search by name, username or address.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-verify",
    title: "Verify",
    text: "New passengers wait here. Check their ID photo and selfie, then approve (and grant the discount if their ID proves it) or reject with a reason. The photos are deleted after your decision.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-map",
    title: "Map",
    text: "See where drivers are right now. Drivers who never turned on location sharing are listed under the map.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-attendance",
    title: "Attendance",
    text: "See who is in the line now, and which drivers were present at the terminal on any date. A tap of the NFC card counts as present.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-override",
    title: "Override",
    text: "Manual control. Assign a waiting ride to a driver, or cancel it, when the NFC tap cannot happen (lost card, reader or kiosk offline). Every override is logged.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-incidents",
    title: "Incidents and SOS",
    text: "SOS alerts show here right away with a sound. Acknowledge, add a note, then resolve. Open the location link to see where the person is.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-log",
    title: "Log",
    text: "The full dispatch history: route, driver, fare and status of every ride.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-reports",
    title: "Reports",
    text: "Completed rides, average rating and SOS or incident counts. Download them as Excel or print a PDF.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-status",
    title: "Status",
    text: "Live check that the system and the kiosk are online. It refreshes every few seconds.",
    skipIfMissing: true,
  },
  {
    target: "admin-tab-accounts",
    title: "Accounts (super admin)",
    text: "Create and manage staff accounts. Only a super admin sees this tab and the Data tab.",
    skipIfMissing: true,
  },
  {
    target: "admin-help",
    title: "That is it!",
    text: "Tap the ? button any time to see this guide again.",
  },
];
