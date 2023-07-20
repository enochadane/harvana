# Getting Started with harvast chat bot

1 . Import the js file in the head tag

```html
<head>
  ...
  <script
    type="module"
    crossorigin
    src="https://d3tcb4ubx62w4o.cloudfront.net/v1/chatbot.js"
  ></script>
  ...
</head>
```

2. Add a div element anywhere in the body tag with the `harvastchat`

```html
<body>
  ...
  <div id="harvastchat"></div>
  ...
</body>
```

And your good to go .

### Add file .env.local for local development.

VITE_APP_DOMAIN=http://localhost:5173

### deploy to S3.
This will upload to S3, and invalidate Cloudfront.

```
sh ./deploy.sh
```

