// initiate XHR object
let xhr = new XMLHttpRequest;

// URL with data
let url = './health_article.json';

// HTTP GET request, true = asynchronous
xhr.open('GET', url, true);

// we expect the response type to be json
xhr.responseType = 'json';

// what happens when the data is successfully loaded
xhr.onload = () => {
    // retrieves articles arrays from the JSON response
    let articles = xhr.response.articles;
    // retrieves the HTML element with the ID 'articles'
    let articlesDiv = document.getElementById('articles');

    // iterate through articles array
    articles.forEach(article => {
        let articleDiv = document.createElement('div');
        articleDiv.classList.add('article');

        let title = document.createElement('h2');
        title.textContent = article.title;
        articleDiv.appendChild(title);

        let description = document.createElement('p');
        description.textContent = article.description;
        articleDiv.appendChild(description);

        let waysToAchieveHeader = document.createElement('h3');
        waysToAchieveHeader.textContent = "Ways to Achieve:"
        articleDiv.appendChild(waysToAchieveHeader);

        let waysToAchieveList = document.createElement('ul');
        article.ways_to_achieve.forEach(ways => {
            let li = document.createElement('li');
            li.textContent = ways;
            waysToAchieveList.appendChild(li);
        });
        articleDiv.appendChild(waysToAchieveList);

        let benefitsHeader = document.createElement('h3');
        benefitsHeader.textContent = "Benefits:"
        articleDiv.appendChild(benefitsHeader);

        let benefitsList = document.createElement('ul');
        article.benefits.forEach(benefit => {
            let li = document.createElement('li');
            li.textContent = benefit;
            benefitsList.appendChild(li);
        });
        articleDiv.appendChild(benefitsList);

        let line = document.createElement('hr');
        articleDiv.append(line);

        articlesDiv.appendChild(articleDiv);
    });
}

xhr.send();