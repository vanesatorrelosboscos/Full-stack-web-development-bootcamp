
$("button").css("background-color", "yellow");
$("button").css("color", "blue");
let h1 = $("h1");
h1.css("font-size", "5rem");
h1.html("Hello, jQuery!");
h1.text("Hello, jQuery!!!");
$("a").attr("href", "https://www.bing.com");
$("a").text("Go to Bing");

$("button").click(function(){
    $("h1").toggleClass("red-title");
});

$(document).on("keydown", function(event) {
    if (event.key === "Enter") {
        $("h1").toggleClass("red-title");
    }else{
        h1.text(event.key);
    }
});

$(".btn").css("background-color", "green");
