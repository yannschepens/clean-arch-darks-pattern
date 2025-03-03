const fs = require('fs');
const asciidoctor = require('@asciidoctor/core')();
const asciidoctorRevealjs = require('@asciidoctor/reveal.js');
const plantuml = require('asciidoctor-plantuml')

plantuml.register(asciidoctor.Extensions)
asciidoctorRevealjs.register();

const distDirPath = './dist';

const options = {safe: 'safe', backend: 'revealjs', to_dir: distDirPath, mkdirs: true, standalone: true,
    attributes: {
        //'plantuml-server-url': 'http://plantuml:8080',  FIXME : genere tout dans le même repertoire que les autres images
        //'plantuml-fetch-diagram': true, FIXME : genere tout dans le même repertoire que les autres images
        'plantuml-server-url': 'http://localhost:8080',
        'plantuml-default-format': 'svg'
    }
};
asciidoctor.convertFile('index.adoc', options);

fs.cp('./styles', distDirPath + '/styles', {recursive: true}, (err) => console.error);
fs.cp('./assets', distDirPath + '/assets', {recursive: true}, (err) => console.error);
fs.cp('./node_modules/reveal.js', distDirPath + '/node_modules/reveal.js', {recursive: true}, (err) => console.error);
