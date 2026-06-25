# Run the app in Docker

Build the image (run in PowerShell or bash):

```
docker build -t boltai-app .
```

Run the container and forward port 5173 to the host:

```
docker run --rm -p 5173:5173 -v ${PWD}:/app -w /app boltai-app
```

Open the app at: http://<host>:5173/ (or use the URL Vite prints)
