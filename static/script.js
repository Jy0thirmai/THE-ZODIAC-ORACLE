function getZodiac() {
    let dob = document.getElementById("dob").value;
    if (!dob) {
        alert("Please select a date");
        return;
    }
    let date = new Date(dob);
    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();

    let zodiac = "";

    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) {
        zodiac = "Aquarius"
    } else if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) {
        zodiac = "Pisces";
    } else if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) {
        zodiac = "Aries";
    } else if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) {
        zodiac = "Taurus";
    } else if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) {
        zodiac = "Gemini";
    } else if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) {
        zodiac = "Cancer";
    } else if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) {
        zodiac = "Leo";
    } else if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) {
        zodiac = "Virgo";
    } else if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) {
        zodiac = "Libra";
    } else if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) {
        zodiac = "Scorpio";
    } else if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) {
        zodiac = "Sagittarius";
    } else if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) {
        zodiac = "Capricorn";
    }

    let emoji = "";

    if (zodiac === "Aries") emoji = "♈";
    else if (zodiac === "Taurus") emoji = "♉";
    else if (zodiac === "Gemini") emoji = "♊";
    else if (zodiac === "Cancer") emoji = "♋";
    else if (zodiac === "Leo") emoji = "♌";
    else if (zodiac === "Virgo") emoji = "♍";
    else if (zodiac === "Libra") emoji = "♎";
    else if (zodiac === "Scorpio") emoji = "♏";
    else if (zodiac === "Sagittarius") emoji = "♐";
    else if (zodiac === "Capricorn") emoji = "♑";
    else if (zodiac === "Aquarius") emoji = "♒";
    else if (zodiac === "Pisces") emoji = "♓";

    document.getElementById("western").innerHTML = `
                <div style="font-size:28px">${zodiac}</div>
                <div>${emoji}</div>
                `;



    // -----------------------CHINESE ZODIAC ---------------------------

    let chineseZodiac = "";

    let animals = [
        "Monkey",
        "Rooster",
        "Dog",
        "Pig",
        "Rat",
        "Ox",
        "Tiger",
        "Rabbit",
        "Dragon",
        "Snake",
        "Horse",
        "Goat"
    ];

    chineseZodiac = animals[year % 12];

    let chineseEmoji = "";

    if (chineseZodiac === "Dragon") chineseEmoji = "🐉"; 
    else if (chineseZodiac === "Tiger") chineseEmoji = "🐅";
    else if (chineseZodiac === "Snake") chineseEmoji = "🐍";
    else if (chineseZodiac === "Horse") chineseEmoji = "🐎";
    else if (chineseZodiac === "Rabbit") chineseEmoji = "🐇";
    else if (chineseZodiac === "Rat") chineseEmoji = "🐀";
    else if (chineseZodiac === "Ox") chineseEmoji = "🐂";
    else if (chineseZodiac === "Goat") chineseEmoji = "🐐";
    else if (chineseZodiac === "Monkey") chineseEmoji = "🐒";
    else if (chineseZodiac === "Rooster") chineseEmoji = "🐓";
    else if (chineseZodiac === "Dog") chineseEmoji = "🐕";
    else if (chineseZodiac === "Pig") chineseEmoji = "🐖";

    document.getElementById("chinese").innerHTML = `
                <div style="font-size:28px">${chineseZodiac}</div>
                <div>${chineseEmoji}</div>
                `;


    // --------------------------INDIAN ASTROLOGY------------------------------

    let indianZodiac = "";

    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) {
        indianZodiac = "Mesha (Aries)";
    }
    else if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) {
        indianZodiac = "Vrishabha";
    }
    else if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) {
        indianZodiac = "Mithuna";
    }
    else if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) {
        indianZodiac = "Karka";
    }
    else if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) {
        indianZodiac = "Simha";
    }
    else if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) {
        indianZodiac = "Kanya";
    }
    else if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) {
        indianZodiac = "Tula";
    }
    else if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) {
        indianZodiac = "Vrishchika";
    }
    else if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) {
        indianZodiac = "Dhanu";
    }
    else if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) {
        indianZodiac = "Makara";
    }
    else if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) {
        indianZodiac = "Kumbha";
    }
    else if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) {
        indianZodiac = "Meena";
    }

    document.getElementById("indian").innerHTML = `
                <div style="font-size:22px"></div>
                <div>${indianZodiac}</div>
                `;

    // -------------------------------- TREE SIGN -----------------------------------

    let tree = "";

    if ((month == 12 && day >= 24) || (month == 1 && day <= 20)) {
        tree = "Birch (New beginnings, ambition)";
    }
    else if ((month == 1 && day >= 21) || (month == 2 && day <= 17)) {
        tree = "Rowan (Protection, intuition)";
    }
    else if ((month == 2 && day >= 18) || (month == 3 && day <= 17)) {
        tree = "Ash (Creativity, imagination)";
    }
    else if ((month == 3 && day >= 18) || (month == 4 && day <= 14)) {
        tree = "Alder (Courage, leadership)";
    }
    else if ((month == 4 && day >= 15) || (month == 5 && day <= 12)) {
        tree = "Willow (Emotion, intuition)";
    }
    else if ((month == 5 && day >= 13) || (month == 6 && day <= 9)) {
        tree = "Hawthorn (Balance, duality)";
    }
    else if ((month == 6 && day >= 10) || (month == 7 && day <= 7)) {
        tree = "Oak (Strength, stability)";
    }
    else if ((month == 7 && day >= 8) || (month == 8 && day <= 4)) {
        tree = "Holly (Protection, endurance)";
    }
    else if ((month == 8 && day >= 5) || (month == 9 && day <= 1)) {
        tree = "Hazel (Wisdom, knowledge)";
    }
    else if ((month == 9 && day >= 2) || (month == 9 && day <= 29)) {
        tree = "Vine (Flexibility, creativity)";
    }
    else if ((month == 9 && day >= 30) || (month == 10 && day <= 27)) {
        tree = "Ivy (Persistence, growth)";
    }
    else if ((month == 10 && day >= 28) || (month == 11 && day <= 24)) {
        tree = "Reed (Resilience, adaptability)";
    }
    else if ((month == 11 && day >= 25) || (month == 12 && day <= 23)) {
        tree = "Elder (Transformation, endings & rebirth)";
    }

    document.getElementById("tree").innerHTML = `
    <div style="font-size:22px">${tree}</div>
    `;


    // --------------------------- FLOWER SIGN --------------------------------

    let flower = "";

    if (month == 1) {
        flower = "Carnation (Love, admiration)";
    }
    else if (month == 2) {
        flower = "Violet (Faithfulness, humility)";
    }
    else if (month == 3) {
        flower = "Daffodil (New beginnings, hope)";
    }
    else if (month == 4) {
        flower = "Daisy (Purity, innocence)";
    }
    else if (month == 5) {
        flower = "Lily of the Valley (Happiness, sweetness)";
    }
    else if (month == 6) {
        flower = "Rose (Love, passion)";
    }
    else if (month == 7) {
        flower = "Water Lily (Peace, enlightenment)";
    }
    else if (month == 8) {
        flower = "Gladiolus (Strength, integrity)";
    }
    else if (month == 9) {
        flower = "Aster (Wisdom, patience)";
    }
    else if (month == 10) {
        flower = "Marigold (Creativity, warmth)";
    }
    else if (month == 11) {
        flower = "Chrysanthemum (Loyalty, longevity)";
    }
    else if (month == 12) {
        flower = "Narcissus (Hope, renewal)";
    }

    document.getElementById("flower").innerHTML = `
    <div style="font-size:22px">${flower}</div>
    `;


    // --------------------------STAR SIGN-------------------------------

    let star = "";

    if (month == 1) {
        star = "Orion (Hunter energy, leadership)";
    }
    else if (month == 2) {
        star = "Andromeda (Freedom, imagination)";
    }
    else if (month == 3) {
        star = "Pegasus (Creativity, ambition)";
    }
    else if (month == 4) {
        star = "Cassiopeia (Confidence, elegance)";
    }
    else if (month == 5) {
        star = "Lyra (Harmony, artistic soul)";
    }
    else if (month == 6) {
        star = "Cygnus (Balance, transformation)";
    }
    else if (month == 7) {
        star = "Draco (Power, mystery)";
    }
    else if (month == 8) {
        star = "Leo Minor (Courage, pride)";
    }
    else if (month == 9) {
        star = "Virgo Cluster (Logic, clarity)";
    }
    else if (month == 10) {
        star = "Scorpius Core (Intensity, depth)";
    }
    else if (month == 11) {
        star = "Aquila (Vision, ambition)";
    }
    else if (month == 12) {
        star = "Ursa Major (Guidance, strength)";
    }

    document.getElementById("star").innerHTML = `
    <div style="font-size:22px">${star}</div>
    `;

}