"""Launch helper: installs/enables the BlenderMCP addon and starts its socket server.

Usage (GUI, recommended for modeling sessions):
    blender --python tools/blender_autostart.py

The MCP bridge (blender-mcp.exe) then connects to localhost:9876.
"""

import os

import bpy

ADDON_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "blender_addon.py")
ADDON_MODULE = "blender_addon"


def ensure_addon() -> None:
    if ADDON_MODULE not in bpy.context.preferences.addons:
        bpy.ops.preferences.addon_install(filepath=ADDON_FILE, overwrite=True)
        bpy.ops.preferences.addon_enable(module=ADDON_MODULE)
        bpy.ops.wm.save_userpref()
        print(f"[blender_autostart] installed + enabled {ADDON_MODULE}")
    else:
        print(f"[blender_autostart] {ADDON_MODULE} already enabled")


def start_server() -> None:
    if not bpy.context.scene.blendermcp_server_running:
        bpy.ops.blendermcp.start_server()
        print(f"[blender_autostart] MCP socket listening on port {bpy.context.scene.blendermcp_port}")
    else:
        print("[blender_autostart] MCP socket already running")


ensure_addon()
start_server()
