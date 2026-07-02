# Kontent.ai Plugins

## Description
An app to host **Kontent.ai** custom elements.

## Features

- An API to handle **Kontent.ai** requests.
- Reusable components to easily create unique field custom elements.
- Works with **ngrok** for local testing.

## Getting Started

### 1. Installation
To install dependencies, run:
```
yarn install
```

### 2. Development
To run the app locally:
```
yarn dev
```
This will start a dev server (default: `http://localhost:3000`)

### 3. Create Custom Element
Add a new custom element folder in `src/app`, e.g.`src/app/your-custom-element` with a `page.tsx` file inside. This is where you will add your custom element code.

### 4. Test with ngrok
If you want to test the custom elements inside Kontent.ai before deployment:
```
ngrok http 3000
```
Copy the HTTPS URL provided by ngrok (e.g., `https://abcd-1234.ngrok-free.app`) and add this in Kontent.ai, along with the relevant page name (e.g., `https://abcd-1234.ngrok-free.app/your-custom-element`).

## Kontent.ai Setup
1. Add the Custom element content element to your content type.
2. Add the deployed url or local preview url in the **Hosted code URL (HTTPS)** section.
3. Add any necessary paramaters in the **Parameters {JSON}** section. 

### JSON Parameters
There are a few valid JSON parameters that you can add in the config for unique fields.
1. `contentTypes`: Use this if you want a field to be unique only across specific content types, rather than unique across all content. You should enter the codenames of the content types in an array, e.g. if you want landing pages to have unique titles only compared to other landing pages:
```
{
    "contentTypes": ['landing_page'],
}
```
2. `allowedValues`: Use this if you want your field to only accept certain values. The values (or value) should be passed in an array, e.g:
```
{
    "allowedValues": [
        "Footer",
    ]
}
```
3. `validationRegex`: Use this if you want your field to match a specific regex pattern. Make sure to escape any backslashes in your regex. You must also pass a validation message, e.g.:
```
{
    "validationRegex": {
        "regex": "\\bhi\\b",
        "validationMessage": "This field must include the word 'hi'."
    }
}
```
