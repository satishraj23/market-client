const nodeConfig = require('./babel.config.node.js');

module.exports = Object.assign(
    {},
    nodeConfig,
    {
//Environment-Specific Configuration
//env.cypress.plugins: This specifies that when running tests with Cypress, the istanbul plugin will be used. //Istanbul is a code coverage tool that instruments the code to track which parts are executed during testing. //By including this plugin in the Cypress environment, you can generate coverage reports for your tests.
        env: {
            test: {
                plugins: nodeConfig.env.test.plugins
            }
        },
        plugins: [
// This plugin allows the use of decorators, a proposed feature in JavaScript that provides a way to modify //classes and class methods. The configuration specifies the version of the decorators proposal to use, in //this case, 2023-01.
            '@babel/plugin-proposal-class-properties'
        ],
        presets: [
            [
                '@babel/env',
                {
                    shippedProposals: true
                }
            ],
            '@babel/preset-typescript',
            [
                '@babel/preset-react',
                {
                    'runtime': 'automatic'
                }
            ]
        ]
    }
);