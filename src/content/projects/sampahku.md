---
title: Sampahku.id
summary: Take a photo of household waste to identify its category and get a disposal tip. I built the backend API controllers and the service that runs the team’s model.
role: Cloud Computing · Bangkit Academy 2024
stack: [Express, Flask, TensorFlow, Google Cloud Run]
order: 2
draft: false
repo: https://github.com/C242-PS210-Sampahku
cover:
  src: ../../assets/projects/sampahku.webp
  alt: Sampahku.id logo with a green leaf
---

## My contribution

For our December 2024 capstone, I implemented Express controllers for user accounts, reminders and predictions. I documented the endpoints with Swagger UI and built a Flask service that exposes the machine learning team’s TensorFlow model over HTTP.

## From a photo to a disposal tip

1. The Flutter app sends a photo to the Express API, which verifies the user’s Firebase token.
2. The API stores the image in Cloud Storage and forwards it to Flask. The model returns a category and confidence score.
3. Express looks up a disposal recommendation in MySQL and saves the result and image reference to the user’s scan history.
4. The app displays the category and tip. Users can revisit previous scans, read articles and schedule reminders.

## Why two services?

The Node.js API handles accounts and scan history. A separate Python service runs the model, so each runtime has its own Docker image. The team’s architecture used Cloud Run for both services and Cloud SQL for MySQL.

## Evidence and limits

The team reported 92.84% accuracy on its test dataset. That result applies to the evaluation dataset. The historical cloud deployment has not been verified live.

[Express API](https://github.com/C242-PS210-Sampahku/CC-main-api) · [Flask service](https://github.com/C242-PS210-Sampahku/CC-model-serving) · [Model evaluation](https://github.com/C242-PS210-Sampahku/ML)
