// ==============================
// SHOW LOGIN / SIGNUP
// ==============================
function showSignup() {

    document.getElementById("loginBox").style.display = "none";

    document.getElementById("signupBox").style.display = "block";
}

function showLogin() {

    document.getElementById("signupBox").style.display = "none";

    document.getElementById("loginBox").style.display = "block";
}

// ==============================
// 30 APPLIANCES
// ==============================
const applianceList = [

    { name: "Fan", watt: 75 },
    { name: "Fridge", watt: 150 },
    { name: "AC", watt: 1500 },
    { name: "Heater", watt: 2000 },
    { name: "Iron", watt: 1000 },
    { name: "Washing Machine", watt: 600 },
    { name: "Water Pump", watt: 1000 },
    { name: "Microwave", watt: 1200 },
    { name: "Geyser", watt: 2000 },
    { name: "Cooler", watt: 250 },

    { name: "Induction Stove", watt: 1800 },
    { name: "TV", watt: 120 },
    { name: "Laptop", watt: 80 },
    { name: "Desktop Computer", watt: 300 },
    { name: "Mobile Charger", watt: 10 },
    { name: "Air Purifier", watt: 60 },
    { name: "Mixer Grinder", watt: 500 },
    { name: "Rice Cooker", watt: 700 },
    { name: "Toaster", watt: 850 },
    { name: "Hair Dryer", watt: 1000 },

    { name: "Electric Kettle", watt: 1500 },
    { name: "Vacuum Cleaner", watt: 1400 },
    { name: "Dishwasher", watt: 1300 },
    { name: "Printer", watt: 100 },
    { name: "Router", watt: 20 },
    { name: "CCTV Camera", watt: 15 },
    { name: "Tube Light", watt: 40 },
    { name: "LED Bulb", watt: 12 },
    { name: "Speaker System", watt: 200 },
    { name: "Water Purifier", watt: 60 }
];

// ==============================
// LOAD APPLIANCES WITH WATT DROPDOWN
// ==============================
function loadAppliances() {

    const applianceContainer =
        document.getElementById("appliances");

    const newApplianceContainer =
        document.getElementById("newAppliances");

    applianceContainer.innerHTML = "";

    newApplianceContainer.innerHTML = "";

    // MULTIPLE WATT OPTIONS
    const wattOptions = {

        "Fan": [50, 75, 100],
        "Fridge": [100, 150, 250],
        "AC": [1000, 1500, 2000],
        "Heater": [1000, 1500, 2000],
        "Iron": [750, 1000, 1200],
        "Washing Machine": [400, 600, 800],
        "Water Pump": [500, 750, 1000],
        "Microwave": [800, 1000, 1200],
        "Geyser": [1500, 2000, 2500],
        "Cooler": [150, 250, 350],

        "Induction Stove": [1200, 1800, 2200],
        "TV": [80, 120, 200],
        "Laptop": [50, 80, 120],
        "Desktop Computer": [200, 300, 500],
        "Mobile Charger": [5, 10, 20],
        "Air Purifier": [40, 60, 90],
        "Mixer Grinder": [300, 500, 750],
        "Rice Cooker": [500, 700, 1000],
        "Toaster": [600, 850, 1200],
        "Hair Dryer": [800, 1000, 1500],

        "Electric Kettle": [1000, 1500, 2000],
        "Vacuum Cleaner": [1000, 1400, 1800],
        "Dishwasher": [1000, 1300, 1800],
        "Printer": [50, 100, 150],
        "Router": [10, 20, 30],
        "CCTV Camera": [10, 15, 25],
        "Tube Light": [20, 40, 60],
        "LED Bulb": [7, 12, 18],
        "Speaker System": [100, 200, 400],
        "Water Purifier": [40, 60, 100]
    };

    applianceList.forEach(app => {

        let wattDropdown = "";

        wattOptions[app.name].forEach(watt => {

            wattDropdown += `
                <option value="${watt}">
                    ${watt}W
                </option>
            `;
        });

        // PROFILE APPLIANCES
        applianceContainer.innerHTML += `

            <div class="applianceItem">

                <input type="checkbox"
                       value="${app.name}"
                       class="applianceCheck">

                <label>
                    ${app.name}
                </label>

                <select class="wattSelect">

                    ${wattDropdown}

                </select>

            </div>
        `;

        // NEW APPLIANCES
        newApplianceContainer.innerHTML += `

            <div class="applianceItem">

                <input type="checkbox"
                       value="${app.name}"
                       class="newApplianceCheck">

                <label>
                    ${app.name}
                </label>

                <select class="newWattSelect">

                    ${wattDropdown}

                </select>

            </div>
        `;
    });
}

loadAppliances();

// ==============================
// SIGNUP
// ==============================
function signup() {

    const name =
        document.getElementById("signupName").value;

    const email =
        document.getElementById("signupEmail").value;

    const password =
        document.getElementById("signupPassword").value;

    fetch("/api/signup", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            password
        })
    })

    .then(res => res.json())

    .then(data => {

        if (data.status === "error") {

            alert(data.message);

            return;
        }

        alert("Signup Successful ✅");

        showLogin();
    })

    .catch(err => {

        console.log(err);

        alert("Signup Failed");
    });
}

// ==============================
// LOGIN
// ==============================
function login() {

    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;

    fetch("/api/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email,
            password
        })
    })

    .then(res => res.json())

    .then(data => {

        if (data.status === "error") {

            alert(data.message);

            return;
        }

        localStorage.setItem(
            "user_id",
            data.user_id
        );

        document.getElementById(
            "loginBox"
        ).style.display = "none";

        document.getElementById(
            "signupBox"
        ).style.display = "none";

        document.getElementById(
            "appBox"
        ).style.display = "block";

        document.getElementById(
            "navBar"
        ).style.display = "block";

        document.getElementById(
            "user_id"
        ).value = data.user_id;

        // FIRST LOGIN
        if (!data.profile_exists) {

            showProfile();

            alert(
                "Complete profile first"
            );
        }

        else {

            showDashboard();

            loadProfile();

            loadHistory();
        }
    })

    .catch(err => {

        console.log(err);

        alert("Login Failed");
    });
}

// ==============================
// CREATE PROFILE
// ==============================
function createProfile() {

    const profileName =
        document.getElementById(
            "profileName"
        ).value;

    const house_type =
        document.getElementById(
            "house_type"
        ).value;

    const members =
        document.getElementById(
            "members"
        ).value;

    const checkedApps =
        document.querySelectorAll(
            ".applianceCheck:checked"
        );

    let appliances = [];

    checkedApps.forEach(app => {

        // GET PARENT DIV
        const parent =
            app.parentElement;

        // GET SELECTED WATT
        const watt =
            parent.querySelector(
                ".wattSelect"
            ).value;

        appliances.push({

            name: app.value,

            watt: parseInt(watt)
        });
    });

    fetch("/api/create-profile", {

        method: "POST",

        headers: {
            "Content-Type":
            "application/json"
        },

        body: JSON.stringify({

            user_id:
            localStorage.getItem(
                "user_id"
            ),

            profile_name:
            profileName,

            house_type,

            members,

            appliances
        })
    })

    .then(res => res.json())

    .then(data => {

        if (data.status === "error") {

            alert(data.message);

            return;
        }

        alert(
            "Profile Saved Successfully ✅"
        );

        showDashboard();

        loadProfile();
    })

    .catch(err => {

        console.log(err);

        alert(
            "Profile Save Failed ❌"
        );
    });
}

// ==============================
// LOAD PROFILE  ✅ UPDATED
// ==============================
function loadProfile() {

    const user_id = localStorage.getItem("user_id");

    fetch(`/api/get-profile/${user_id}`)
    .then(res => res.json())
    .then(data => {

        if (data.status === "error") return;

        const user = data.data;

        let html = `
            <p><b>Name:</b> ${user.name}</p>
            <p><b>Email:</b> ${user.email}</p>
            <p><b>House Type:</b> ${user.house_type}</p>
            <p><b>Total Members:</b> ${user.members}</p>
            <h3>Appliances</h3>
        `;

        user.appliances.forEach(app => {
            html += `
                <div class="applianceRow">
                    <span>${app.name} (${app.watt}W)</span>
                    <button
                        class="deleteBtn"
                        onclick="deleteAppliance('${app.name}')"
                        title="Remove ${app.name}">
                        ✕
                    </button>
                </div>
            `;
        });

        document.getElementById("profileData").innerHTML = html;
    });
}

// ==============================
// DELETE APPLIANCE  ✅ NEW
// ==============================
function deleteAppliance(applianceName) {

    if (!confirm(`Remove "${applianceName}" from your profile?`)) return;

    const user_id = localStorage.getItem("user_id");

    fetch("/api/delete-appliance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: user_id,
            appliance_name: applianceName
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "error") {
            alert(data.message);
            return;
        }
        // Refresh profile instantly without page reload
        loadProfile();
    })
    .catch(err => {
        console.log(err);
        alert("Delete Failed ❌");
    });
}
// ==============================
// CALCULATE ENERGY
// ==============================
function calculateEnergy() {

    const user_id = localStorage.getItem("user_id");

    if (!user_id) {
        alert("Session expired. Please login again.");
        logout();
        return;
    }

    const unitsInput = document.getElementById("units").value.trim();

    if (unitsInput === "") {
        alert("Please enter the total electricity units");
        return;
    }

    const units = parseFloat(unitsInput);

    if (isNaN(units) || units <= 0) {
        alert("Please enter a valid positive number for units");
        return;
    }

    document.getElementById("result").innerHTML = "<p>Calculating...</p>";

    fetch("/api/calculate-energy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: user_id,
            total_units: units
        })
    })
    .then(res => res.json())
    .then(data => {

        if (data.status === "error") {
            alert(data.message);
            document.getElementById("result").innerHTML = "";
            return;
        }

        let html = `
            <h3>Total Units: ${data.adjusted_units}</h3>
            <h3>Total Bill: ₹${data.bill}</h3>
            <h3>Appliance Breakdown</h3>
        `;

        data.breakdown.forEach(item => {
            html += `<p>${item.name} (${item.watt}W) → ${item.units} units</p>`;
        });

        document.getElementById("result").innerHTML = html;

        // ✅ Refresh history after each calculation
        loadHistory();
    })
    .catch(err => {
        console.log(err);
        alert("Calculation Failed. Check your connection.");
        document.getElementById("result").innerHTML = "";
    });
}

// ==============================
// LOAD HISTORY ✅ NEW
// ==============================
function loadHistory() {

    const user_id = localStorage.getItem("user_id");

    fetch(`/api/get-history/${user_id}`)
    .then(res => res.json())
    .then(data => {

        if (data.status === "error" || data.history.length === 0) {
            document.getElementById("historyList").innerHTML =
                "<p>No history yet.</p>";
            return;
        }

        let html = "";

        data.history.forEach((record, index) => {
            html += `
                <div class="historyItem">
                    <b>#${index + 1} — ${record.calculated_at.split("T")[0]}</b>
                    <p>Units: ${record.total_units} | Bill: ₹${record.bill}</p>
                    <p>House: ${record.house_type} | Members: ${record.members}</p>
                </div>
            `;
        });

        document.getElementById("historyList").innerHTML = html;
    })
    .catch(err => console.log("History load error:", err));
}
// ==============================
// ADD MEMBER
// ==============================
function addMember() {

    const name =
        document.getElementById(
            "newMemberName"
        ).value;

    const days =
        document.getElementById(
            "daysStayed"
        ).value;

    if (!name || !days) {

        alert("Enter details");

        return;
    }

    document.getElementById(
        "memberList"
    ).innerHTML += `

        <p>

            ${name}
            stayed for
            ${days} days

        </p>
    `;

    alert(
        "New member added successfully"
    );
}

// ==============================
// UPDATE APPLIANCES
// ==============================
function updateAppliances() {

    const checkedApps =
        document.querySelectorAll(
            ".newApplianceCheck:checked"
        );

    let appliances = [];

    checkedApps.forEach(app => {

        // GET PARENT DIV
        const parent =
            app.parentElement;

        // GET SELECTED WATT
        const watt =
            parent.querySelector(
                ".newWattSelect"
            ).value;

        appliances.push({

            name: app.value,

            watt: parseInt(watt)
        });
    });

    fetch("/api/update-appliances", {

        method: "POST",

        headers: {
            "Content-Type":
            "application/json"
        },

        body: JSON.stringify({

            user_id:
            localStorage.getItem(
                "user_id"
            ),

            appliances
        })
    })

    .then(res => res.json())

    .then(data => {

        alert(
            "Appliances Updated Successfully ✅"
        );

        loadProfile();
    })

    .catch(err => {

        console.log(err);

        alert(
            "Update Failed ❌"
        );
    });
}

// ==============================
// NAVIGATION
// ==============================
function showDashboard() {

    document.getElementById(
        "dashboardSection"
    ).style.display = "block";

    document.getElementById(
        "profileSection"
    ).style.display = "none";

    document.getElementById(
        "myProfileSection"
    ).style.display = "none";
}

function showProfile() {

    document.getElementById(
        "dashboardSection"
    ).style.display = "none";

    document.getElementById(
        "profileSection"
    ).style.display = "block";

    document.getElementById(
        "myProfileSection"
    ).style.display = "none";
}

function showMyProfile() {

    document.getElementById(
        "dashboardSection"
    ).style.display = "none";

    document.getElementById(
        "profileSection"
    ).style.display = "none";

    document.getElementById(
        "myProfileSection"
    ).style.display = "block";

    loadProfile();
}

// ==============================
// LOGOUT
// ==============================
function logout() {

    localStorage.removeItem(
        "user_id"
    );

    location.reload();
}