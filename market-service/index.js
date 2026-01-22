const express = require('express');
const { ApolloServer, gql } = require('apollo-server-express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

async function startServer() {
    const app = express();
    app.use(cors());
    app.use(express.json()); // Enable JSON parsing for the Buy endpoint

    // --- GRAPHQL SETUP ---
    const typeDefs = gql`
        type Stock { symbol: String, company: String, price: Float, sector: String }
        type Query { getStocks: [Stock] }
    `;

    let stocks = [
        { symbol: 'AAPL', company: 'Apple Inc.', price: 150.00, sector: 'Tech' },
        { symbol: 'GOOGL', company: 'Alphabet', price: 2800.00, sector: 'Tech' },
        { symbol: 'AMZN', company: 'Amazon', price: 3400.00, sector: 'Consumer' },
    ];

    const resolvers = { Query: { getStocks: () => stocks } };
    const apolloServer = new ApolloServer({ typeDefs, resolvers });
    await apolloServer.start();
    apolloServer.applyMiddleware({ app });

    // --- REST ENDPOINT (TRANSACTION LOGIC) ---
    // This mimics an Order Management System
    let orderBook = [];
    app.post('/buy', (req, res) => {
        const { symbol, price } = req.body;
        if(!symbol || !price) return res.status(400).json({error: "Invalid Data"});
        
        const order = { id: Date.now(), symbol, price, status: 'EXECUTED' };
        orderBook.push(order);
        
        console.log(`✅ TRADE: Bought ${symbol} at $${price}`);
        res.json({ message: 'Order Executed', order });
    });

    // --- REAL-TIME SOCKETS ---
    const httpServer = http.createServer(app);
    const io = new Server(httpServer, { cors: { origin: "*" } });

    setInterval(() => {
        stocks = stocks.map(stock => ({
            ...stock,
            price: +(stock.price * (1 + (Math.random() * 0.02 - 0.01))).toFixed(2)
        }));
        io.emit('market-update', stocks);
    }, 2000);

    httpServer.listen(4000, () => {
        console.log(`🚀 Market Service (GraphQL + Socket + REST) on port 4000`);
    });
}
startServer();