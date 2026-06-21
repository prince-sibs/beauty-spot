import icons from "./icons.js";
const iconTags = document.querySelectorAll("icon");

iconTags.forEach(tag => {
    const iconName = tag.getAttribute("name");
    tag.icon = {
        add: newIcon => {
            icons[newIcon] ? (tag.innerHTML = icons[newIcon]) : "";
        },
        remove: () => {
            tag.innerHTML = "";
        }
    };
    if (icons[iconName]) {
        tag.innerHTML = icons[iconName];
    }
});
