// Sendo s e t, verificar se t é anagrama de s


const s = "roma";
const t = "amor";

function isAnagram(s, t) {

    let result = false;

    // Separa, ordena e por fim, junta
    let sortS = s.split('').sort().join('');
    let sortT = t.split('').sort().join('');
    return result = sortS === sortT
}

console.log(isAnagram(s, t));