function tellStory (name, mood, activity) {
    if (typeof name !== "string" || typeof mood !== "string" || typeof activity !== "string")
        {
            return "Error: name, mood and activity must all be strings."
        }
    return `This is ${name}. ${name} is a nice person. Today they are ${mood}. They are ${activity} all day. The end.`
}

console.log(tellStory("Boki", "happy", "coding"));
alert(tellStory("Boki", "happy", "coding"));
