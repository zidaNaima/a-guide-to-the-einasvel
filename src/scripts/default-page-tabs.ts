import { navigate } from "astro:transitions/client";

document.addEventListener("astro:before-preparation", (event) => {
    const targetPath = event.to.pathname;

    switch (true) {
        case (targetPath === "/galaxy"): {
            // prevent navigation to the targetPath
            event.preventDefault();
            // switch to saved entry page or default entry page
            const newPath =
                sessionStorage.getItem("galaxyPgTab") || "/galaxy/mk'mih'oh";
            navigate(newPath);
        }
            break;

        case (targetPath === "/organic-life"): {
            event.preventDefault();
            const newPath =
                sessionStorage.getItem("lifePgTab") || "/organic-life/animals";
            navigate(newPath);
        }
            break;

        case (targetPath === "/society"): {
            event.preventDefault();
            const newPath =
                sessionStorage.getItem("societyPgTab") || "/society/enausq'hl";
            navigate(newPath);
        }
            break;

        case (targetPath === "/language"): {
            event.preventDefault();
            const newPath =
                sessionStorage.getItem("langPgTab") || "/language/naunohhloh";
            navigate(newPath);
        }
            break;

        case (targetPath === "/stories"): {
            event.preventDefault();
            const newPath =
                sessionStorage.getItem("storiesPgTab") || "/stories/nonfiction";
            navigate(newPath);
        }
            break;

        case (targetPath === "/about"): {
            event.preventDefault();
            const newPath =
                sessionStorage.getItem("aboutPgTab") || "/about/naima";
            navigate(newPath);
        }
            break;

        default:
            break;
    }
});

document.addEventListener("astro:page-load", () => {
    const currPath = window.location.pathname;

    switch (true) {
        case (currPath.startsWith("/galaxy/")):
            // save current path (excluding specific section)
            sessionStorage.setItem("galaxyPgTab", currPath.split("#")[0]);
            break;

        case (currPath.startsWith("/organic-life/")):
            sessionStorage.setItem("lifePgTab", currPath.split("#")[0]);
            break;

        case (currPath.startsWith("/society/")):
            sessionStorage.setItem("societyPgTab", currPath.split("#")[0]);
            break;

        case (currPath.startsWith("/language/")):
            sessionStorage.setItem("langPgTab", currPath.split("#")[0]);
            break;

        case (currPath.startsWith("/stories/")):
            sessionStorage.setItem("storiesPgTab", currPath.split("#")[0]);
            break;

        case (currPath.startsWith("/about/")):
            sessionStorage.setItem("aboutPgTab", currPath.split("#")[0]);
            break;

        default:
            break;
    }
});