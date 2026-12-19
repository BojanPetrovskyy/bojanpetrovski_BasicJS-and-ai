let animal = {
    name: "Fox",
    kind: "mammal",
    speak: function (message){
        if (message === null || message.trim() === "") {
            console.log(`The ${this.name} has nothing to say to you.`);
            return;
        }
        console.log(`The ${this.name} says: "${message}"`);
    }
}

//animal.speak("Aloha friend!");
animal.speak(prompt("What does the fox say?"));