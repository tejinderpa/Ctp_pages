import json
import os

cid = "be1aae14-418b-4a82-97b6-a4b93ae26b02"
path = f"C:\\Users\\HP\\.gemini\\antigravity-ide\\brain\\{cid}\\.system_generated\\logs\\transcript.jsonl"

if os.path.exists(path):
    with open(path, "r", encoding="utf-8") as f:
        for idx, line in enumerate(f):
            try:
                data = json.loads(line)
                if "tool_calls" in data and data["tool_calls"]:
                    for tc in data["tool_calls"]:
                        name = tc.get("name")
                        args = tc.get("args", {})
                        if isinstance(args, str):
                            try:
                                args = json.loads(args)
                            except:
                                pass
                        target = args.get("TargetFile") or args.get("AbsolutePath") or args.get("DirectoryPath")
                        if target:
                            target = target.strip('\'"')
                            print(f"Step {data.get('step_index')}: {name} -> {target}")
            except Exception as e:
                pass
