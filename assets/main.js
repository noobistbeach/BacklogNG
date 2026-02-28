let db;

// the following block of code opens the database or creates it if it does not already exist
// it also handles updating the database should there have been revisions to the database

const request = indexedDB.open("backlogDB", 1);

request.onupgradeneeded = (event) => {
    db = event.target.result;
    db.createObjectStore("games", { keyPath: "id", autoIncrement: true });
    console.log("Database Setup Complete");
};

request.onsuccess = (event) => {
    db = event.target.result;
    console.log("Database Opened Successfully");
};

// thiss block of code handles the addition of the game to the database

function addNextGame() {
    const name = document.getElementById('gameName').value;
    if (!name) return alert("Type a name of a game!");

    const transaction = db.transaction(["games"], "readwrite");
    const store = transaction.objectStore("games");

    store.add({ title:  name, dateAdded: new Date() });

    transaction.oncomplete = () => {
        document.getElementById('gameName').value ="";
        alert("Game added!");
    };
}

// this block of code handles the selection of a random game from the database and
// presents it on the screen

function pickRandomGame() {
    const transaction = db.transaction(["games"], "readonly");
    const store = transaction.objectStore("games");
    const getAllRequest = store.getAll();

    getAllRequest.onsuccess = () => {
        const games = getAllRequest.result;
        if (games.length === 0) {
            document.getElementById('nextGame').textContext = "Backlog is Empty!";
            return;
        }

        const randomIndex = Math.floor(Math.random() * games.length);
        const choice = games[randomIndex];

        document.getElementById('nextGame').textContent = `yeet ${choice.title} from your Backlog`;
    };
}


