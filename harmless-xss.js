console.log("XSS_TEST_EXECUTED");

document.documentElement.setAttribute("data-xss-test","confirmed");

alert("Hello XSS");
