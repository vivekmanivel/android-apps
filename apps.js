// One entry per app. scripts/publish.sh updates version, date and apk for you.
window.APPS = [
  {
    "slug": "expense-planner",
    "icon": "apps/expense-planner/icon.png",
    "title": "Expense Planner",
    "version": "1.27.0",
    "released": "2026-12-01",
    "category": "Personal finance",
    "guide": "apps/expense-planner/user-guide.html",
    "privacy": "apps/expense-planner/privacy.html",
    "play": "https://play.google.com/store/apps/details?id=com.usualylabs.expenseplanner",
    "apk": "ExpensePlanner-1.27.0.apk",
    "msi": "ExpensePlanner-1.27.0.msi",
    "summary": "A private, offline-first family expense tracker and budget planner. Quick add by voice or receipt photo, who spent it, budgets and plans, encrypted on your own devices, with a Windows companion that syncs over your home network. No accounts, no ads, no analytics.",
    "tags": ["Offline-first", "Encrypted on device", "Voice & receipts"],
    "requires": "Android 8.0+ · Windows"
  },
  {
    "slug": "ingredient-advisor",
    "icon": "apps/ingredient-advisor/icon.svg",
    "title": "Food Ingredient Advisor",
    "version": "0.3.0",
    "released": "2026-10-11",
    "category": "Food & health",
    "apk": "IngredientAdvisor-0.3.0.apk",
    "summary": "Point the camera at the ingredients list on a UK food label. Get a verdict for your diets, allergies and goals, see how each ingredient is made from raw materials, and compare similar products. Labels are read on the phone.",
    "tags": ["UK labels", "On-device reading", "Prototype"],
    "requires": "Android 8.0+"
  }
];
