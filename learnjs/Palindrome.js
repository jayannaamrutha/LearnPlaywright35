function isPalindrome(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    if (str === reversed) {
        return "Palindrome";
    } else {
        return "Not a Palindrome";
    }
}

// String
let str = "madam";
console.log(isPalindrome(str));