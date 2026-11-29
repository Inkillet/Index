function prescriptOptions() {

    const min = 1;
    const max = 14;
    const randomInt = Math.floor(Math.random() * (max - min + 1)) + min;

    switch (randomInt) {
        case 1:
            return "Greatsword";
            break;
        case 2:
            return "Long Sword";
            break;
        case 3:
            return "Sword and Shield";
            break;
        case 4:
            return "Dual Blades";
            break;
        case 5:
            return "Hammer";
            break;
        case 6:
            return "Hunting Horn";
            break;
        case 7:
            return "Lance";
            break;
        case 8:
            return "Gunlance";
            break;
        case 9:
            return "Switch Axe";
        case 10:
            return "Charge Blade";
            break;
        case 11:
            return "Insect Glaive";
            break;
        case 12:
            return "Light Bowgun"
            break;
        case 13:
            return "Heavy Bowgun";
            break;
        default:
            return "Bow"
    }
}