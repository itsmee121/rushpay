# USDT Address Validator

A simple web application to validate if a USDT address belongs to your company by checking against a predefined list of company addresses.

## Features

- Validates USDT addresses across multiple networks (TRC20, ERC20, BEP20, Bitcoin)
- Checks if entered address matches your company's official addresses
- Provides clear success/error messaging
- Responsive design works on desktop and mobile
- Client-side validation (no server required)
- Secure - all processing happens locally in the browser

## How to Use

1. Open `index.html` in any modern web browser
2. Your company's USDT addresses have already been added to the `config.json` file
3. Enter a USDT address in the input field
4. Click "Check Address" to validate
5. See the result indicating if the address belongs to your company

## Supported Networks

- TRC20 (Tron Network)
- ERC20 (Ethereum Network)
- BEP20 (Binance Smart Chain)
- Bitcoin (Omni Layer & SegWit)

## Setup Instructions

1. Clone or download this repository
2. Your USDT addresses have already been added to the `config.json` file
3. Open `index.html` in a web browser

### Adding More Company Addresses

In `config.json`, find the appropriate network section and add your addresses:

```json
{
  "companyAddresses": [
    {
      "network": "TRC20",
      "addresses": [
        // Add your TRC20 addresses here
        // "TYourTronAddressHere..."
      ]
    },
    {
      "network": "ERC20", 
      "addresses": [
        // Your existing addresses are already here
      ]
    },
    {
      "network": "BEP20",
      "addresses": [
        // Your existing addresses are already here
      ]
    }
  ]
}
```

## Security Note

- This validator runs entirely client-side in the browser
- No addresses are sent to any server
- The list of company addresses is stored locally in the config file
- Make sure to protect access to the page where this is hosted

## Deployment

To deploy this validator to GitHub Pages:

1. Push this code to a GitHub repository
2. In your repository settings, go to "Pages"
3. Select source as "Deploy from a branch"
4. Select the main branch and root folder
5. Your validator will be available at `https://yourusername.github.io/repository-name`

## License

This project is open source and available under the MIT License.