function anagrams(str1, str2) {
    // convert both strings to Uppercase
    str1 = str1.toUpperCase();
    str2 = str2.toUpperCase();

    // check length
    if (str1.length !== str2.length) {
        console.log("Both strings are not anagrams");
        return;
    }

    // sort and compare
    let s1 = str1.split('').sort().join('');
    let s2 = str2.split('').sort().join('');

    if (s1 === s2) {
        console.log("Both strings are anagrams");
    } else {
        console.log("Both strings are not anagrams");
    }
}

// input
let str1 = "Mary";
let str2 = "army";

anagrams(str1, str2);