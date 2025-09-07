const buttons_js = document.querySelectorAll("button"); //δήλωση μιας μεταβλητής όπου φτιάχνει μια λίστα με όλα τα στοιχεία HTML με selector <button></button>. Ουσιαστικά η λίστα είναι όσο μεγάλη όσα είναι και όλα τα κουμπία συνολικά

const input_field_js = document.getElementById("result"); //δήλωση μιας μεταβλητής όπου ψάχνει στο DOM το στοιχείο HTML με id = "result"

// buttons_js.length = 17;

// buttons_js[0] = με το πρώτο κουμπί "C" , buttons_js[1] = με το δεύτερο κουμπί "/" ,..., buttons_js[16] = με το τελευτέο κουμπί "."

//σε κάθε buttons_js[i] προσθέτω ένα addEventListener

//γενικός κανόνας element.addEventListener("event", function() => { εδώ ο κώδικας που θα τρέξει } );
// Εδω το event που περιμένει είναι "click"
// Εδώ έχουμε ένα arrow function () => {Σώμα της συνάρτησης} . Συνάρτηση μου δεν έχει κάποια παράμετρο γιατί δεν χρειάζεται καμία πληροφορία από έξω.

for (let i = 0; i < buttons_js.length; i++) {
  buttons_js[i].addEventListener("click", () => {
    const buttonValue = buttons_js[i].textContent; //φτιάχνω μια μεταβλητή με όνομα buttonValue όπου κρατά το κείμενο που γράφει μέσα το κάθε i-οστό κουμπί.
    if (buttonValue === "C") {
      clearResult();
    } else if (buttonValue === "=") {
      calculateResult();
    } else {
      appendValue(buttonValue);
    }
  });
}

function clearResult() {
  input_field_js.value = ""; //Κάνω την τιμή (.value) που έχει το <input> στοιχείο του HTML αρχείου κενή.
}

function calculateResult() {
  input_field_js.value = eval(input_field_js.value); // Μέσω της eval διαβάζουμε τι έχει γράψει ο χρήστης στο input στοιχείο input_field_js.value και το εκτελούμε σαν JS κώδικα το αποτέλεσμα το αποθηκεύουμε στην μεταβλητή input_field_js.value
}

function appendValue(buttonValue) {
  input_field_js.value += buttonValue;
  //   inputFieldEl.value = inputFieldEl.value + buttonValue;
}
/*
Η συνάρτηση appendValue παίρνει ως παράμετρο το κείμενο ενός κουμπιού (buttonValue).
Στη συνέχεια, προσθέτει αυτό το κείμενο στο τέλος της τρέχουσας τιμής του πεδίου input (input_field_js.value).
Με άλλα λόγια, κάθε φορά που ο χρήστης πατάει ένα κουμπί με αριθμό ή σύμβολο,
αυτό προστίθεται στο τέλος του περιεχομένου που ήδη εμφανίζεται στο input,
επιτρέποντας στον χρήστη να σχηματίζει αριθμητικές εκφράσεις βήμα-βήμα.
*/
