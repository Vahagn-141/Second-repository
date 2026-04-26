import express, { urlencoded } from 'express';
import fs from 'fs';

const app = express();

app.use(express.json());
app.use(urlencoded());
app.use(express.static('public'));

function getData(file){
    let fileContent = fs.readFileSync(file, 'utf-8');
    let posts = JSON.parse(fileContent);


    return posts
}

function insertData(data, file){
    let content = JSON.stringify(data);

    fs.writeFileSync(file, content);
}

app.get('/post', (req, res) => {

    res.json(getData('posts.json'));

});

app.post('/post', (req,res) => {{
    const {title,content,author,created_at} = req.body;

    let posts = getData('posts.json');

    posts.push({id : posts[posts.length - 1].id + 1, title, content, author, created_at});

    res.send('ok').status(200);

    return insertData(posts,'posts.json')
}})

app.delete('/post/:id', (req,res) => {

    const postId = req.params.id;

    let posts = getData('posts.json');

    posts = posts.filter(post => post.id != postId);

    res.json(posts).status(200);

    return insertData(posts,'posts.json')
});

app.post('/post/:id', (req,res) =>{

    const postId = req.params.id;

    let posts = getData('posts.json');

    posts = posts.file(post => {id, title, content, author, created_at})

    res.send('Edited').status(200);
    
    return insertData(posts,'posts.json')
})

app.listen(3000, () => console.log('runing'));