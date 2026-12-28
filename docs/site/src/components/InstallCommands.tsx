import { CodeBlock } from '@filipgutica/react-ui';

// One command, so the compact variant puts Copy beside it.
export default function InstallCommands() {
  return <CodeBlock code="pipx install pluginbench" language="bash" variant="compact" />;
}
