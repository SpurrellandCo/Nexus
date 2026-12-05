-- Types a file's path into the macOS Open dialog a browser page has just opened, then opens the file. Used for a video too big
-- for the browser tool's own upload. macOS only; the app running osascript needs Accessibility permission.
--
--   osascript choose_file.applescript "/full/path/to/video.mp4" ["Google Chrome"]
--
-- Every keystroke is guarded: before each one it checks the browser is still the frontmost app and an Open panel (a Cancel
-- button beside an Open, Upload or Choose button) is still showing. The path is typed only into a focused text field (the
-- panel's Go to Folder field), Return is pressed only once that field holds exactly the path, and the second Return only
-- while the panel is still open. Any failed check stops it with an error (non-zero exit); whatever it hadn't typed yet is
-- never typed. Prints "chose <path>" on success. The page must still be checked for the right file name afterwards.

property openButtonNames : {"Open", "Upload", "Choose"}

on run argv
	if (count of argv) < 1 then error "usage: osascript choose_file.applescript <file path> [browser app name]"
	set thePath to item 1 of argv
	set appName to "Google Chrome"
	if (count of argv) > 1 then set appName to item 2 of argv
	try
		POSIX file thePath as alias
	on error
		error "no such file: " & thePath
	end try

	tell application appName to activate
	delay 0.5
	my guard(appName, "before opening Go to Folder")

	-- 1. Open the panel's Go to Folder field and wait for it to take focus.
	tell application "System Events" to keystroke "g" using {command down, shift down}
	set field to missing value
	repeat 10 times
		delay 0.2
		set field to my focusedTextField(appName)
		if field is not missing value then exit repeat
	end repeat
	if field is missing value then error "the Go to Folder field didn't open: nothing typed (pick the file by hand)"

	-- 2. Type the path and check the field holds exactly it.
	my guard(appName, "before typing the path")
	tell application "System Events"
		keystroke "a" using {command down}
		keystroke thePath
	end tell
	delay 0.5
	set typed to ""
	try
		tell application "System Events" to set typed to value of field
	end try
	if typed is not thePath then error "the Go to Folder field holds \"" & typed & "\", not the path: Return not pressed (pick the file by hand)"

	-- 3. Return goes to the file; a second Return opens it, only while the panel is still open and the field has closed.
	my guard(appName, "before the first Return")
	tell application "System Events" to key code 36
	delay 1.2
	if my frontIs(appName) and my panelShowing(appName) then
		if my focusedTextField(appName) is not missing value then error "the path wasn't accepted (the Go to Folder field is still open): pick the file by hand"
		tell application "System Events" to key code 36
		delay 1.0
	end if
	if my frontIs(appName) and my panelShowing(appName) then error "the Open dialog is still showing: pick the file by hand"
	return "chose " & thePath
end run

-- Stops the script unless the browser is in front with an Open panel showing.
on guard(appName, whenText)
	if not my frontIs(appName) then error appName & " isn't the frontmost app " & whenText & ": stopped"
	if not my panelShowing(appName) then error "no Open dialog is showing in " & appName & " " & whenText & ": stopped"
end guard

on frontIs(appName)
	tell application "System Events" to return (name of first application process whose frontmost is true) is appName
end frontIs

-- An Open panel: the focused window, or a sheet on it, with a Cancel button and an Open/Upload/Choose button.
on panelShowing(appName)
	set candidates to {}
	tell application "System Events" to tell application process appName
		try
			set w to value of attribute "AXFocusedWindow"
		on error
			return false
		end try
		set candidates to {w}
		try
			set candidates to candidates & (every sheet of w)
		end try
	end tell
	repeat with c in candidates
		set names to my buttonNames(contents of c)
		if names contains "Cancel" then
			repeat with b in openButtonNames
				if names contains (contents of b) then return true
			end repeat
		end if
	end repeat
	return false
end panelShowing

-- The names of a window's buttons, including those one group down.
on buttonNames(c)
	set out to {}
	tell application "System Events"
		try
			set out to out & (name of every button of c)
		end try
		try
			repeat with g in (every group of c)
				try
					set out to out & (name of every button of g)
				end try
			end repeat
		end try
	end tell
	return out
end buttonNames

-- The focused element when it is a text field or combo box (the Go to Folder field), else missing value.
on focusedTextField(appName)
	tell application "System Events" to tell application process appName
		try
			set f to value of attribute "AXFocusedUIElement"
			if (role of f) is in {"AXTextField", "AXComboBox"} then return f
		end try
	end tell
	return missing value
end focusedTextField
