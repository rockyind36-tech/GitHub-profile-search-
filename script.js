/* =========================
   ELEMENTS
========================= */

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const clearBtn =
    document.getElementById("clearBtn");

const suggestions =
    document.getElementById("suggestions");

const results =
    document.getElementById("results");

const message =
    document.getElementById("message");

const loading =
    document.getElementById("loading");

const themeBtn =
    document.getElementById("themeBtn");


/* =========================
   SUGGESTIONS
========================= */

const suggestionUsers = [
    "octocat",
    "torvalds",
    "gaearon",
    "sindresorhus",
    "tj"
];


/* =========================
   SEARCH USER
========================= */

async function searchUser(username = null) {

    const value =
        username ||
        searchInput.value.trim();

    if (!value) {

        showMessage(
            "Please enter a GitHub username."
        );

        return;
    }


    searchInput.value = value;

    clearSuggestions();

    clearMessage();

    results.innerHTML = "";

    showLoading();


    try {

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(value)}`
        );


        if (response.status === 404) {

            throw new Error(
                "GitHub user not found."
            );
        }


        if (!response.ok) {

            throw new Error(
                "GitHub API request failed."
            );
        }


        const user =
            await response.json();


        hideLoading();

        displayUser(user);


    } catch (error) {

        hideLoading();

        showMessage(
            error.message
        );

    }

}


/* =========================
   DISPLAY USER
========================= */

function displayUser(user) {

    const name =
        user.name || user.login;


    const bio =
        user.bio ||
        "This user has no bio.";


    const location =
        user.location
        ? `📍 ${escapeHTML(user.location)}`
        : "";


    const company =
        user.company
        ? `🏢 ${escapeHTML(user.company)}`
        : "";


    const website =
        user.blog
        ? `🔗 ${escapeHTML(user.blog)}`
        : "";


    results.innerHTML = `

        <article class="profile-card">

            <img
                class="profile-avatar"
                src="${user.avatar_url}"
                alt="${escapeHTML(name)}"
            >


            <div class="profile-info">

                <h2 class="profile-name">
                    ${escapeHTML(name)}
                </h2>


                <p class="profile-username">
                    @${escapeHTML(user.login)}
                </p>


                <p class="profile-bio">
                    ${escapeHTML(bio)}
                </p>


                <div class="stats">

                    <div class="stat">
                        <strong>
                            ${formatNumber(user.followers)}
                        </strong>
                        <span>
                            Followers
                        </span>
                    </div>


                    <div class="stat">
                        <strong>
                            ${formatNumber(user.following)}
                        </strong>
                        <span>
                            Following
                        </span>
                    </div>


                    <div class="stat">
                        <strong>
                            ${formatNumber(user.public_repos)}
                        </strong>
                        <span>
                            Repositories
                        </span>
                    </div>

                </div>


                <div class="details">

                    ${location}

                    ${company}

                    ${website}

                </div>


                <a
                    class="profile-link"
                    href="${user.html_url}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View GitHub Profile
                </a>

            </div>

        </article>

    `;

}


/* =========================
   NUMBER FORMAT
========================= */

function formatNumber(number) {

    return new Intl.NumberFormat().format(
        number || 0
    );

}


/* =========================
   HTML ESCAPE
========================= */

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        String(value);

    return div.innerHTML;

}


/* =========================
   MESSAGE
========================= */

function showMessage(text) {

    message.textContent = text;

}


function clearMessage() {

    message.textContent = "";

}


/* =========================
   LOADING
========================= */

function showLoading() {

    loading.classList.remove("hidden");

}


function hideLoading() {

    loading.classList.add("hidden");

}


/* =========================
   SUGGESTIONS
========================= */

searchInput.addEventListener(
    "input",
    function () {

        const value =
            searchInput.value
                .trim()
                .toLowerCase();


        if (!value) {

            clearSuggestions();

            clearBtn.classList.remove("show");

            return;
        }


        clearBtn.classList.add("show");


        const matches =
            suggestionUsers.filter(
                user =>
                    user.includes(value)
            );


        if (!matches.length) {

            clearSuggestions();

            return;
        }


        suggestions.innerHTML =
            matches.map(
                user => `

                    <div
                        class="suggestion"
                        data-user="${user}"
                    >

                        <span class="suggestion-icon">
                            🔍
                        </span>

                        <span>
                            ${user}
                        </span>

                    </div>

                `
            ).join("");


        suggestions.classList.remove(
            "hidden"
        );


        document
            .querySelectorAll(".suggestion")
            .forEach(item => {

                item.addEventListener(
                    "click",
                    function () {

                        searchUser(
                            this.dataset.user
                        );

                    }
                );

            });

    }
);


/* =========================
   CLEAR BUTTON
========================= */

clearBtn.addEventListener(
    "click",
    function () {

        searchInput.value = "";

        results.innerHTML = "";

        clearMessage();

        clearSuggestions();

        clearBtn.classList.remove(
            "show"
        );

        searchInput.focus();

    }
);


/* =========================
   SEARCH BUTTON
========================= */

searchBtn.addEventListener(
    "click",
    function () {

        searchUser();

    }
);


/* =========================
   ENTER KEY
========================= */

searchInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            searchUser();

        }

    }
);


/* =========================
   QUICK SEARCH
========================= */

document
    .querySelectorAll(".quick-search button")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                searchUser(
                    this.dataset.user
                );

            }
        );

    });


/* =========================
   CLOSE SUGGESTIONS
========================= */

document.addEventListener(
    "click",
    function (event) {

        if (
            !event.target.closest(
                ".search-container"
            )
        ) {

            clearSuggestions();

        }

    }
);


function clearSuggestions() {

    suggestions.innerHTML = "";

    suggestions.classList.add(
        "hidden"
    );

}


/* =========================
   DARK MODE
========================= */

themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark"
        );


        const dark =
            document.body.classList.contains(
                "dark"
            );


        themeBtn.textContent =
            dark ? "☀️" : "🌙";


        localStorage.setItem(
            "darkMode",
            dark
        );

    }
);


/* =========================
   REMEMBER THEME
========================= */

const savedTheme =
    localStorage.getItem(
        "darkMode"
    );


if (savedTheme === "true") {

    document.body.classList.add(
        "dark"
    );

    themeBtn.textContent = "☀️";

}