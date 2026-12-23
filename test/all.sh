cd "$(dirname "$0")/.."
curl -s -o /dev/null http://127.0.0.1:8123/ || { nohup python3 -m http.server 8123 --bind 127.0.0.1 --directory src >/dev/null 2>&1 </dev/null & sleep 1; }
pids=(); for i in "$@"; do (timeout 100 node test/t$i.mjs > /tmp/t$i.log 2>&1; code=$?; echo "t$i exit $code" >> /tmp/t$i.log; exit $code) & pids+=($!); done
bad=0; for p in "${pids[@]}"; do wait $p || bad=1; done
for i in "$@"; do head -c 3000 /tmp/t$i.log; grep -q FAIL /tmp/t$i.log && bad=1; done; exit $bad
