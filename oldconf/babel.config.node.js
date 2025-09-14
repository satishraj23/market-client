module.exports = {
    env: {
        test: {
            plugins: [
                'istanbul'
            ]
        }
    },
    presets: [
        [
            '@babel/env',
            {
                shippedProposals: true,
                targets: {
                    node: 'current'
                }
            }
        ],
        '@babel/preset-typescript'
    ]
};