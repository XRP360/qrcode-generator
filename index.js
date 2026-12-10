/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import inquirer from 'inquirer';
import qr from "qr-image";
import fs from "node:fs";

inquirer
  .prompt([
  {
    type: "input",
    name: "url",
    message: "What is the URL?",
       validate: function (input) {
        if (input.trim() === "") {
          return "Please enter a URL.";
        }
        return true;
      }

  }  
  ])
    .then((answers) => { 
        const x = answers.url;
        const qrImage = qr.image(x, {
    type: "png",
    size: 10,
    margin: 4,
    ec_level: "H"
});  

    const destination = fs.createWriteStream("image.png");

    qrImage.pipe(destination);


     destination.on("finish", () => {
      console.log("QR image saved successfully.");
    });

    destination.on("error", (err) => {
      console.error("Error saving image:", err);
    });


    fs.writeFile('./URL.txt', x, err => {
  if (err) {
    console.error(err);
  } else {

            console.log(" url saved  succusfully")




    // file written successfully
  }
});

}

)
  .catch((error) => {
    if (error.isTtyError) {

        console.log("Prompt could not be rendered in this environment.")
      // Prompt couldn't be rendered in the current environment
    } else {

                console.log("irade nashenakhte")
                    console.error(error);


      // Something else went wrong
    }
  });




  