let db;

const request = window.indexedDB.open("backlogDB", 1);

request.onupgradeneeded = (event) => {
    db.event.target.result;
    db.createObjectStore("games", {keyPath: "id", autoIncrement: true });
    console.log("Database Setup Complete");
};

request.onsuccess = (event) => {
    db = event.target.result;
    console.log("Database Opened Successfully");
};

function addGame() {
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



