
export default function styleFactory() {
    var currentLocation = window.location;
    console.log(currentLocation.href);

    const defaultStyle = {
        "mode":"embedded",
        "background-color": "red",
        "color": "white",
        "font-size": "20px",
    }
    if(currentLocation.href.includes("localhost")) {        
        return {
            "mode":"localhost",
            "background-color": "blue",
            "color": "white",
            "font-size": "20px",
        }
    }else if(currentLocation.href=="https://d3tcb4ubx62w4o.cloudfront.net/") {
        return {
            "mode":"website",
            "background-color": "green",
            "color": "white",
            "font-size": "20px",
        }
    }else{
        return defaultStyle;
    }
}