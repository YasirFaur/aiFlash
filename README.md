
<p align="center">
  <img src="images/aiFlash_AGI.PNG" alt="aiFlash Interface" width="100%">
</p>

# ⚡ aiFlash

**Edge AI Terms: Learn. Recall. Prove.**

An interactive glossary with more than 200 Edge AI terms, explained in simple English (B1). It helps you remember each term, not just read it.

**[▶ Live Demo](https://yasirfaur.github.io/aiFlash/)**

## How It Works

Open a term, then use **Listen**, **Focus** or **Test Me** to practice.
When you are ready, take the six-stage assessment:

| Stage | Name | What you do |
|---|---|---|
| 1 | Listen | Hear and read the explanation |
| 2 | Focus | Type the longest word, line by line |
| 3 | Progressive Focus | Keep typing key words as the text gets shorter |
| 4 | Cumulative Building | Type each new sentence as the text grows |
| 5 | Multiple Choice | Pick the sentence that matches the term |
| 6 | Fill in the Blank | Type the missing word |

Finish all stages to get an **Achievement Card** with your name, grade, time and ID.
The card records your practice. It is not an accredited certificate.


<p align="center">
  <img src="images/agi.png" alt="aiFlash Interface" width="100%">
</p>

## Topics

- **Hardware:** CPU, IC, Sensor Fusion, Accelerometer
- **Embedded ML:** TinyML, Feature Extraction, Image Classification
- **Data:** ETL, Data Cleaning, Bias, Overfitting
- **MLOps:** CI/CD, OTA, Version Control
- **Governance:** EU AI Act, GDPR, HIPAA

## Run Locally

```bash
git clone https://github.com/YasirFaur/aiFlash.git
cd aiFlash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project Structure

```
index.html            Term index
terms/                Term pages and the assessment
images/               Term diagrams
script.js             Listen and practice features
Achievement_card.js   Assessment stages and card
sentences.json        Sentences for multiple choice
style.css             Styles
```

Built with HTML, CSS and vanilla JavaScript. Hosted on GitHub Pages.

## Privacy

The assessment asks for your name and email. Card data is sent to the project owner through [EmailJS](https://www.emailjs.com/).

:!: Your data is not sold or published.

## Author

**Yasir Faur** ([@YasirFaur](https://github.com/YasirFaur)), Industrial Electronics Specialist and Embedded Systems Developer.

## License

Source code: [MIT License](LICENSE).
Term texts and images: © Yasir Faur. All rights reserved.