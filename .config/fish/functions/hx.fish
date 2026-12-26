# helix scratch buffer with persistence and spellchecker lsp support
function hx --wraps helix
    if test (count $argv) -ne 0
        command helix $argv
        return
    end

    set -l state_home "$XDG_STATE_HOME"
    if test -z "$state_home"
        set state_home "$HOME/.local/state"
    end

    set -l dir "$state_home/helix"
    mkdir -p -m 700 -- "$dir"; or return 1

    command helix "$dir/scratch.txt"
end
