# Worked examples

## Greet someone

From the repository root, try the [greeter](https://github.com/forbish/sh-helpers/blob/main/examples/greeter).
The environment sets the message. The flag sets how many times to print it.

```sh
GREETER_MESSAGE=Hello sh examples/greeter --times 2 Ada
```

```text
Hello, Ada!
Hello, Ada!
```

Try `--times 0`. The parser rejects it before the greeting loop starts.

## Validate a port

Save this example as `listen` beside [the library](guide.md#installation).
It prints the selected port without opening a socket.

```sh
#!/bin/sh
. "$(dirname "$0")/sh-helpers"

port=''
arg_int -v port -f --port -f -p -e PORT -d 8080 -g 1 -l 65535
parse_args "$@"
printf 'Listening on port %s\n' "$port"
```

| Run                           | Selected port |
| ----------------------------- | ------------- |
| `sh listen`                   | 8080          |
| `PORT=9000 sh listen`         | 9000          |
| `PORT=9000 sh listen -p 3000` | 3000          |

## Wrap a command

Use `--` to [pass flags through](arguments.md#forwarding-arguments).
This wrapper logs the number of remaining arguments when verbose mode is on.

```sh
#!/bin/sh
. "$(dirname "$0")/sh-helpers"

parse_args "$@"
shift "$PARSE_ARGS_CONSUMED"
info "Passing $# arguments to head"
exec head "$@"
```

Save as `first` and run `sh first --verbose -- -n 2 README.md`.
Only `-n 2 README.md` reaches `head`.

## More scripts

- [Health probe](https://github.com/forbish/sh-helpers/blob/main/examples/health) uses retries and HTTP client detection.
- [Script template](https://github.com/forbish/sh-helpers/blob/main/examples/template) shows how to lay out a new command.
- [Docker examples](https://github.com/forbish/sh-helpers/tree/main/examples) cover local testing and a pinned, checksum-verified build.
