# Next.js on Docker

Build a production image and smoke-test a Next.js service from a clean checkout.

[![CI](https://github.com/Sohail-AI-Architect/docker_use_in_nextjs/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/docker_use_in_nextjs/actions/workflows/ci.yml) ![Next.js 16.5.3](https://img.shields.io/badge/Next.js%2016.5.3-155e75?style=flat-square) ![React 19](https://img.shields.io/badge/React%2019-374151?style=flat-square) ![Docker](https://img.shields.io/badge/Docker-6d28d9?style=flat-square)

[Check runs](https://github.com/Sohail-AI-Architect/docker_use_in_nextjs/actions) · [Report an issue](https://github.com/Sohail-AI-Architect/docker_use_in_nextjs/issues)

## How it works

The builder installs locked dependencies and compiles the App Router project. The runtime copies the standalone server, static assets and public files. It listens on port 3000 as the node user.

## Run locally

Use Node.js 24 and npm.

~~~sh
git clone https://github.com/Sohail-AI-Architect/docker_use_in_nextjs.git
cd docker_use_in_nextjs
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000). No environment credentials are required. Stop the development server before starting the container. Remove the test container with `docker rm -f preview` after checking the response.

## Verify changes

~~~sh
npm run lint
npm run typecheck
npm run build
docker build -t next-example .
docker run -d --name preview -p 127.0.0.1:3000:3000 next-example
curl --retry 10 --retry-delay 2 --retry-all-errors --fail --silent --show-error --output /dev/null http://127.0.0.1:3000/
~~~
