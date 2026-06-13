import { log } from 'console';
import express, { urlencoded } from 'express';
import fs from 'fs';

const app = express();

app.use(express.json());
app.use(urlencoded());
app.use(express.static('public'));

function getData(file) {
    let fileContent = fs.readFileSync(file, 'utf-8');
    let posts = JSON.parse(fileContent);

    return posts
}

function insertData(data, file) {
    let content = JSON.stringify(data);

    fs.writeFileSync(file, content);
}

app.get('/post', (req, res) => {
    let posts = getData('posts.json');

    const search = req.query.search;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.total) || 10;

    if (search) {
        posts = posts.filter(elem => {
            if (
                elem?.title?.toLowerCase()?.includes(search.toLowerCase()) ||
                elem?.content?.toLowerCase()?.includes(search.toLowerCase()) ||
                elem?.author?.toLowerCase()?.includes(search.toLowerCase()) ||
                elem?.id == search
            ) {
                return true;
            }
            return false;
        });
    }
    let total = posts.length;
    let start = (page - 1) * limit;
    let end = start + limit;
    let currentProducts = posts.slice(start, end);

    res.json({
        page: page,
        limit: limit,
        total: total,
        data: currentProducts
    });
});
app.post('/post', (req, res) => {
    {
        const { title, content, author, created_at } = req.body;

        let posts = getData('posts.json');

        posts.push({ id: parseInt(posts[posts.length - 1].id) + 1, title, content, author, created_at });

        res.send('ok').status(200);

        return insertData(posts, 'posts.json')
    }
})
app.delete('/post/:id', (req, res) => {

    const postId = req.params.id;

    let posts = getData('posts.json');

    posts = posts.filter(post => post.id != postId);

    res.json(posts).status(200);

    return insertData(posts, 'posts.json')
});

app.get('/post/:id', (req, res) => {

    const postId = req.params.id;

    let posts = getData('posts.json');

    const post = posts.find(post => post.id == postId);

    res.json(post).status(200);

    return insertData(posts, 'posts.json')
});

app.put('/post', (req, res) => {

    const postId = req.body.id;

    const { title, content, author, created_at } = req.body;

    let posts = getData('posts.json');

    posts = posts.map(elem => {
        if (elem.id == postId) {
            return {
                title: title,
                content: content,
                author: author,
                created_at: created_at,
                id: elem.id
            }
        }

        return elem
    });

    insertData(posts, 'posts.json');

    res.json(posts).status(200);
});




app.listen(3000, () => console.log('runing'));
