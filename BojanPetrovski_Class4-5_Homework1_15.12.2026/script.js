function tellStory (name, mood, activity) {
    if (typeof name !== "string" || typeof mood !== "string" || typeof activity !== "string")
        {
            return "Error: name, mood and activity must all be strings."
        }
    return `String example: This is ${name}. ${name} is a nice person. Today they are ${mood}. They are ${activity} all day. The end.`
}

console.log(tellStory("Boki", "happy", "coding"));
alert(tellStory("Boki", "happy", "coding"));


function tellStoryArray (info) {
    if (!Array.isArray(info) || info.length !== 3) {
        return "Error: pass an array [name, mood, activity]."
    }
    const [name, mood, activity] = info;
    return `Array example: This is ${name}. ${name} is a nice person. Today they are ${mood}. They are ${activity} all day. The end.`
}

console.log(tellStoryArray(["Boki", "tired", "testing" ]));
alert(tellStoryArray(["Boki", "tired", "testing" ]));