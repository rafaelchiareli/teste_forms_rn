import { registerRootComponent } from 'expo';


import CadastroBasico from './src/screens/CadastroBasico';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(CadastroBasico);
