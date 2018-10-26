FROM node:9.5
# Create app directory
WORKDIR /app
COPY server.js apiAccessToken.js package.json yarn.lock /app/
RUN yarn install --production

# Bundle app source
COPY . .

EXPOSE 80
CMD [ "node", "server.js" ]
