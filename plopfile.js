/** @type {function(import('plop').NodePlopAPI): void} */
const config = (plop) => {
  plop.setGenerator('component', {
    description: 'Design System Component',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Name of the component',
        validate: (value) => {
          if (/[A-Z][A-Za-z]{2,}/.test(value)) {
            return true
          }
          return 'Name must be PascalCase and at least 3 characters long'
        },
      },
      {
        type: 'list',
        name: 'type',
        choices: [
          { name: 'Atom', value: 'atoms' },
          { name: 'Molecule', value: 'molecules' },
          { name: 'Organism', value: 'organisms' },
          { name: 'Template', value: 'templates' },
        ],
        message: 'What type of component?',
      },
      {
        type: 'confirm',
        name: 'tests',
        message: 'Do you want to add tests?',
        default: true,
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'packages/ui/src/components/{{type}}/{{kebabCase name}}/{{name}}.tsx',
        templateFile: 'plop-templates/component/component.hbs',
      },
      {
        type: 'add',
        path: 'packages/ui/src/components/{{type}}/{{kebabCase name}}/{{name}}.stories.tsx',
        templateFile: 'plop-templates/component/component.stories.hbs',
      },
      {
        type: 'add',
        path: 'packages/ui/src/components/{{type}}/{{kebabCase name}}/{{name}}.test.tsx',
        templateFile: 'plop-templates/component/component.test.hbs',
        skip: (answers) => (!answers.tests ? 'Skipping tests' : false),
      },
    ],
  })
}

module.exports = config
