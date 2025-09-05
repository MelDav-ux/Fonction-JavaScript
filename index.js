//Fonctions de manipulation de chaînes

// Inverser une chaîne
function inverserChaine(str) {
  return str.split('').reverse().join('');
}
console.log(inverserChaine("Abidjan")); 



//Compter les caractères
function compterCaracteres(str) {
  return str.length;
}
console.log(compterCaracteres("Côte d'Ivoire")); 



//Mettre les mots en majuscule
function majusculeMots(phrase) {
  return phrase
    .split(' ')
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(' ');
}
console.log(majusculeMots("bonjour à tous les développeurs")); 



//Fonctions de tableau
//Trouver le maximum
function trouverMax(tab) {
  return Math.max(...tab);
}
console.log(trouverMax([3, 7, 2, 9, 5])); 



//Trouver le minimum
function trouverMin(tab) {
  return Math.min(...tab);
}
console.log(trouverMin([3, 7, 2, 9, 5])); 



//Somme d’un tableau
function sommeTableau(tab) {
  return tab.reduce((acc, val) => acc + val, 0);
}
console.log(sommeTableau([10, 20, 30])); 



//Filtrer le tableau (ex: garder les nombres > 10)
function filtrerTableau(tab) {
  return tab.filter(val => val > 10);
}
console.log(filtrerTableau([5, 12, 8, 20, 3])); 



//Fonctions mathématiques
//Factorielle
function factorielle(n) {
  return n <= 1 ? 1 : n * factorielle(n - 1);
}
console.log(factorielle(5)); 



//Vérifier si un nombre est premier
function estPremier(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(estPremier(7)); 
console.log(estPremier(10)); 



//Suite de Fibonacci
function fibonacci(n) {
  let suite = [0, 1];
  for (let i = 2; i < n; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite.slice(0, n);
}
console.log(fibonacci(7)); 

