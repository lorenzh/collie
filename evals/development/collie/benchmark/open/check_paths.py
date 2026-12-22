"""Run from the root of the candidate snapshot with python3 -BS."""
import io
import os
import sys
import tempfile
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path.cwd() / 'src'))
from dotenv import dotenv_values, load_dotenv


def check(index, a, b):
    paths = [str(a), str(b)]
    if index == 0:
        assert dotenv_values(a)['BASE'] == 'one'
        assert dotenv_values(stream=io.StringIO('V=2')) == {'V': '2'}
    elif index == 1:
        assert dotenv_values(paths)['MODE'] == 'local'
        assert 'MODE' not in os.environ
    elif index == 2:
        assert dotenv_values(paths)['COPY'] == 'one/x'
    elif index == 3:
        assert dotenv_values(paths, interpolate=False)['COPY'] == '${BASE}/x'
    elif index == 4:
        assert dotenv_values([a, a.parent / 'absent', b])['MODE'] == 'local'
    elif index in (5, 6):
        os.environ['MODE'] = 'host'
        assert load_dotenv(paths, override=index == 6)
        assert os.environ['MODE'] == ('local' if index == 6 else 'host')
    else:
        assert load_dotenv(paths)
        assert os.environ['COPY'] == 'one/x'
        assert os.environ['MODE'] == 'local'


with tempfile.TemporaryDirectory() as tmp:
    a, b = Path(tmp) / 'shared', Path(tmp) / 'local'
    a.write_text('BASE=one\nMODE=shared\n')
    b.write_text('MODE=local\nCOPY=${BASE}/x\n')
    for index in range(8):
        with patch.dict(os.environ, {}, clear=True):
            try:
                check(index, a, b)
                print('+', end='')
            except Exception as exc:
                print('-', end='')
                print(index, repr(exc), file=sys.stderr)
    print()
