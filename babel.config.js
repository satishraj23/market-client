/* module.exports = {
    extends: './oldconf/babel.config.js'
} */


const importDirectoryPlugin = 'import-directory';
const moduleResolverPlugin = [
    'module-resolver',
    { root: '.src/support' }];

/*Exporting the Configuration, This line exports an object that contains the Babel configuration. This exported object will be used by Babel when transpiling the project files.*/
module.exports = {
    env: {
        'cypress': {
            plugins: [
                'istanbul'
            ]
        }
    },
    plugins: [
        /*Environment-Specific Configuration env.cypress.plugins: This specifies that when running tests with Cypress, the istanbul plugin will be used. Istanbul is a code coverage tool that instruments the code to track which parts are executed during testing. By including this plugin in the Cypress environment, you can generate coverage reports for your tests.*/
        ['@babel/plugin-proposal-decorators', {
            'version': '2023-01'
        }],
        /*This plugin enables the use of class properties syntax, allowing you to define properties directly within class bodies.*/
        '@babel/plugin-proposal-class-properties',
        /*This plugin allows the use of static blocks in classes, which is a way to execute initialization code for static properties of a class.*/
        '@babel/plugin-proposal-class-static-block',
        moduleResolverPlugin,
        importDirectoryPlugin
    ],
    presets: [
        [
            /*This preset enables the use of the latest JavaScript features while ensuring compatibility with specified environments. The shippedProposals: true option allows the use of JavaScript proposals that are finalized and available in current environments.*/
            '@babel/env',
            {
                shippedProposals: true,
                targets: {
                    node: 'current' /*This specifies that the code should be transpiled to be compatible with the current version of Node.js*/
                }
            }
        ],
        '@babel/preset-typescript', /*This preset allows Babel to process TypeScript code, enabling the use of TypeScript syntax during transpilation.*/
        [
            '@babel/preset-react',  /*This preset enables the use of React JSX syntax. The option 'runtime': 'automatic' specifies the new JSX transform introduced in React 17, which allows JSX to be compiled without needing to import React in every file that uses JSX*/
            {
                'runtime': 'automatic'
            }
        ]
    ]
};