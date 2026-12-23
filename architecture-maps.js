export const alternativeLayouts = {
  outposts: {
    nodes: {
      slack:['Slack','Engineer requests a fix'],
      bot:['Devin Bot','Starts a child session'],
      brain:['Brain','Plans the work'],
      model:['Model endpoints','Return responses to prompts'],
      worker:['Outposts worker','Runs commands and edits files'],
      git:['GitLab Self-Managed','Holds code and merge requests'],
      artifacts:['Artifact repository','Supplies approved packages'],
      ci:['Bank CI and reviewer','Check the fix and decide what merges'],
    },
    desktop: {
      box:'0 0 1080 370',
      zones:[['Cognition’s Cloud',476,20,230,107],['AI models · logical view',782,20,260,107],['Your bank’s infrastructure',230,203,812,155]],
      cards:[['slack',26,57,180],['bot',257,57,170],['brain',490,57,202],['model',796,57,232],['worker',526,243,209],['git',260,243,192],['artifacts',260,307,192],['ci',799,243,229]],
      paths:[['01','M 206 78 H 257',true],['02','M 427 78 H 490'],['03','M 603 243 V 99'],['04','M 692 78 H 796',true],['05','M 526 264 H 452'],['06','M 570 285 V 328 H 452'],['09','M 260 264 H 244 V 353 H 905 V 285']],
      labels:[['Outbound HTTPS',614,167]],
    },
    mobile: {
      box:'0 0 340 727',
      zones:[['Cognition’s Cloud',8,170,324,76],['AI models · logical view',61,280,271,78],['Your bank’s infrastructure',8,392,324,328]],
      cards:[['slack',20,16,300],['bot',20,93,300],['brain',20,198,300],['model',74,308,246],['worker',20,422,300],['git',20,502,300],['artifacts',20,582,300],['ci',20,662,300]],
      paths:[['01','M 170 58 V 93',true],['02','M 170 135 V 198'],['03','M 20 443 H 14 V 219 H 20'],['04','M 251 240 V 308',true],['05','M 167 464 V 502'],['06','M 320 448 H 327 V 603 H 320'],['09','M 20 522 H 14 V 683 H 20']],
      labels:[['Outbound HTTPS',62,379]],
    },
  },
  mainframe: {
    nodes: {
      source:['Mainframe source','COBOL, JCL and copybooks'],
      input:['Amazon S3 inputs','Source staged for the job'],
      transform:['AWS Transform','Assess and Reimagine'],
      output:['Amazon S3 outputs','Business logic and requirements'],
      git:['GitLab Self-Managed','Approved artifacts and code'],
      devbox:['Devbox','Builds and tests the change'],
      ci:['Bank CI and reviewer','Run checks and decide what merges'],
    },
    desktop: {
      box:'0 0 1080 356',
      zones:[['Bank’s AWS account',243,21,227,311],['AWS-managed service',502,21,245,114],['Dedicated tenant VPC',787,137,265,100],['Your bank’s delivery workflow',502,254,550,78]],
      cards:[['source',24,65,174],['input',257,65,199],['transform',516,65,217],['output',257,276,199],['git',516,280,217],['devbox',801,173,237],['ci',801,280,237]],
      paths:[['01','M 198 86 H 257'],['02','M 456 86 H 516'],['03','M 600 107 V 175 H 390 V 276'],['04','M 456 299 H 516'],['05','M 801 194 H 754 V 290 H 733',true],['06','M 733 301 H 801']],
      labels:[['Reviewed import · A16',472,238]],
    },
    mobile: {
      box:'0 0 340 764',
      zones:[['Bank’s AWS account',8,105,324,76],['AWS-managed service',8,213,324,76],['Bank’s AWS account',8,320,324,76],['Your bank’s repository',8,443,324,76],['Dedicated tenant VPC',8,555,324,76],['Your bank’s delivery workflow',8,680,324,76]],
      cards:[['source',20,17,300],['input',20,133,300],['transform',20,241,300],['output',20,348,300],['git',20,471,300],['devbox',20,583,300],['ci',20,708,300]],
      paths:[['01','M 235 59 V 133'],['02','M 235 175 V 241'],['03','M 235 283 V 348'],['04','M 235 390 V 471'],['05','M 235 513 V 583',true],['06','M 320 491 H 327 V 729 H 320']],
      labels:[['Reviewed import · A16',62,422]],
    },
  },
};
