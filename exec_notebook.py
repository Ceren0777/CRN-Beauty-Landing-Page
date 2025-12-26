import nbformat
from nbclient import NotebookClient
from pathlib import Path

nb_path = Path('CRN_Beauty_CRISP_DM_Business_Understanding.ipynb')
if not nb_path.exists():
    raise SystemExit(f'Notebook not found: {nb_path}')

nb = nbformat.read(str(nb_path), as_version=4)
client = NotebookClient(nb, timeout=600, kernel_name='crn-venv')
print('Executing notebook...')
client.execute()
nbformat.write(nb, str(nb_path))
print('Notebook executed and saved.')
