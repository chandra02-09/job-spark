$gitPath = "C:\Program Files\Git\cmd\git.exe"
& $gitPath init
& $gitPath add .
& $gitPath commit -m "Initial commit for JobSpark portal"
& $gitPath branch -M main
& $gitPath remote add origin "https://github.com/chandra02-09/job-spark.git"
& $gitPath push -u origin main
