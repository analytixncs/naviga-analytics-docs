// Generated from static/downloads/report-library/*.json for prototype use only.
window.CATALOG = {
 "informerVersion": "5.8.6",
 "items": [
  {
   "slug": "join-ad-brand-product-groups",
   "title": "JOIN-Ad Brand Product Groups",
   "description": "Brand reps by Product group overrides",
   "type": "dataset",
   "category": "Clients",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/join-ad-brand-product-groups",
   "status": "complete",
   "fields": [
    {
     "label": "Brand Product Group Key",
     "alias": "id",
     "description": "Key composed of ClientId*BrandId*ProductGroupID This is the field that you will join to other queries to get product group brand reps"
    },
    {
     "label": "Brand Key",
     "alias": "brandKey",
     "description": "Key composed of ClientID*Brand ID"
    },
    {
     "label": "Brand Product Group Inactive Ind",
     "alias": "brandProductGroupInactiveInd",
     "description": "\"Y\" = Inactive Brand"
    },
    {
     "label": "Brand Product Group Date",
     "alias": "brandProductGroupDate",
     "description": "The date that this group of reps became active"
    },
    {
     "label": "Brand Product Group Rep Ids",
     "alias": "brandProductGroupRepIds",
     "description": "An array of rep ids for the the reps that are currently active"
    },
    {
     "label": "Brand Product Group Rep Pcts",
     "alias": "brandProductGroupRepPcts",
     "description": "An array of rep pcts for the the reps that are currently active"
    },
    {
     "label": "Brand Product Group Rep Groups",
     "alias": "brandProductGroupRepGroups",
     "description": "An array of rep group ids for the the reps that are currently active"
    },
    {
     "label": "Brand Product Group Rep Names",
     "alias": "brandProductGroupRepNames",
     "description": "An array of rep names for the the reps that are currently active"
    },
    {
     "label": "Brand Product Group Rep Id 1",
     "alias": "brandProductGroupRepId 1",
     "description": "Current active Rep 1 id"
    },
    {
     "label": "Brand Product Group Rep Pct 1",
     "alias": "brandProductGroupRepPct 1",
     "description": "Current active Rep 1 pct"
    },
    {
     "label": "Brand Product Group Rep Group 1",
     "alias": "brandProductGroupRepGroup 1",
     "description": "Current active Rep 1 group"
    },
    {
     "label": "Brand Product Group Rep Name 1",
     "alias": "brandProductGroupRepName 1",
     "description": "Current active Rep 1 name"
    },
    {
     "label": "Brand Product Group Rep Id 2",
     "alias": "brandProductGroupRepId 2",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Pct 2",
     "alias": "brandProductGroupRepPct 2",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Group 2",
     "alias": "brandProductGroupRepGroup 2",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Name 2",
     "alias": "brandProductGroupRepName 2",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Id 3",
     "alias": "brandProductGroupRepId 3",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Pct 3",
     "alias": "brandProductGroupRepPct 3",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Group 3",
     "alias": "brandProductGroupRepGroup 3",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Name 3",
     "alias": "brandProductGroupRepName 3",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Id 4",
     "alias": "brandProductGroupRepId 4",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Pct 4",
     "alias": "brandProductGroupRepPct 4",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Group 4",
     "alias": "brandProductGroupRepGroup 4",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Name 4",
     "alias": "brandProductGroupRepName 4",
     "description": ""
    }
   ]
  },
  {
   "slug": "join-ad-brand-product-reps",
   "title": "JOIN-Ad Brand Product Reps",
   "description": "Brand Product Override Reps",
   "type": "dataset",
   "category": "Clients",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/join-ad-brand-product-reps",
   "status": "complete",
   "fields": [
    {
     "label": "Brand Product Key",
     "alias": "id",
     "description": "Key composed of ClientId*BrandId*ProductID This is the field that you will join to other queries to get product brand reps"
    },
    {
     "label": "Brand Key",
     "alias": "brandId",
     "description": "Key composed of ClientID*Brand ID"
    },
    {
     "label": "Brand Product Assign In Oe",
     "alias": "brandProductAssignInOE",
     "description": "\"Y\" if Assign In O.E. is set \"N\" if not."
    },
    {
     "label": "Brand Product Date",
     "alias": "brandProductDate",
     "description": "The date that this group of reps became active"
    },
    {
     "label": "Brand Product Rep Ids",
     "alias": "brandProductRepIds",
     "description": "An array of rep ids that are currently active"
    },
    {
     "label": "Brand Product Rep Pcts",
     "alias": "brandProductRepPcts",
     "description": "An array of rep pcts that are currently active"
    },
    {
     "label": "Brand Product Rep Groups",
     "alias": "brandProductRepGroups",
     "description": "An array of rep group ids that are currently active"
    },
    {
     "label": "Brand Product Rep Names",
     "alias": "brandProductRepNames",
     "description": "An array of rep names that are currently active"
    },
    {
     "label": "Brand Product Rep Id 1",
     "alias": "brandProductRepId 1",
     "description": "Current active Rep 1 id"
    },
    {
     "label": "Brand Product Rep Pct 1",
     "alias": "brandProductRepPct 1",
     "description": "Current active Rep 1 pct"
    },
    {
     "label": "Brand Product Rep Group 1",
     "alias": "brandProductRepGroup 1",
     "description": "Current active Rep 1 group id"
    },
    {
     "label": "Brand Product Rep Name 1",
     "alias": "brandProductRepName 1",
     "description": "Current active Rep 1 name"
    },
    {
     "label": "Brand Product Rep Id 2",
     "alias": "brandProductRepId 2",
     "description": ""
    },
    {
     "label": "Brand Product Rep Pct 2",
     "alias": "brandProductRepPct 2",
     "description": ""
    },
    {
     "label": "Brand Product Rep Group 2",
     "alias": "brandProductRepGroup 2",
     "description": ""
    },
    {
     "label": "Brand Product Rep Name 2",
     "alias": "brandProductRepName 2",
     "description": ""
    },
    {
     "label": "Brand Product Rep Id 3",
     "alias": "brandProductRepId 3",
     "description": ""
    },
    {
     "label": "Brand Product Rep Pct 3",
     "alias": "brandProductRepPct 3",
     "description": ""
    },
    {
     "label": "Brand Product Rep Group 3",
     "alias": "brandProductRepGroup 3",
     "description": ""
    },
    {
     "label": "Brand Product Rep Name 3",
     "alias": "brandProductRepName 3",
     "description": ""
    },
    {
     "label": "Brand Product Rep Id 4",
     "alias": "brandProductRepId 4",
     "description": ""
    },
    {
     "label": "Brand Product Rep Pct 4",
     "alias": "brandProductRepPct 4",
     "description": ""
    },
    {
     "label": "Brand Product Rep Group 4",
     "alias": "brandProductRepGroup 4",
     "description": ""
    },
    {
     "label": "Brand Product Rep Name 4",
     "alias": "brandProductRepName 4",
     "description": ""
    },
    {
     "label": "Brand Product Inactive Ind",
     "alias": "brandProductInactiveInd",
     "description": "\"Y\" = Inactive"
    }
   ]
  },
  {
   "slug": "join-default-brand-rep",
   "title": "JOIN-Default Brand Rep",
   "description": "Loads all the default brand reps into a dataset so that it can be joined to other datasets.",
   "type": "dataset",
   "category": "Clients",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/join-default-brand-rep",
   "status": "complete",
   "fields": [
    {
     "label": "Brand Key",
     "alias": "brandId",
     "description": "Key composed of ClientID*Brand ID This is the field that you will join to other queries to get default brand reps."
    },
    {
     "label": "Default Date",
     "alias": "defaultDate",
     "description": "The date that this group of reps became active"
    },
    {
     "label": "Brand Product ID",
     "alias": "id",
     "description": "Key composed of Client ID*Brand ID*Product ID In this case the product id will always be \"Default\""
    },
    {
     "label": "Default Assign In Oe",
     "alias": "defaultAssignInOE",
     "description": "\"Y\" if Assign In O.E. is set \"N\" if not."
    },
    {
     "label": "Default Rep Ids",
     "alias": "defaultRepIds",
     "description": "An array of rep ids that are currently active"
    },
    {
     "label": "Default Rep Names",
     "alias": "defaultRepNames",
     "description": "An array of rep names for the the reps that are currently active"
    },
    {
     "label": "Default Rep Pcts",
     "alias": "defaultRepPcts",
     "description": "An array of rep percentages for the current default reps"
    },
    {
     "label": "Default Rep Groups",
     "alias": "defaultRepGroups",
     "description": "An array of rep group ids for the the reps that are currently active"
    },
    {
     "label": "Default Rep Id 1",
     "alias": "defaultRepId 1",
     "description": "Current active Rep 1 id"
    },
    {
     "label": "Default Rep Pct 1",
     "alias": "defaultRepPct 1",
     "description": "Current active Rep 1 pct"
    },
    {
     "label": "Default Rep Group 1",
     "alias": "defaultRepGroup 1",
     "description": "Current active Rep 1 group"
    },
    {
     "label": "Default Rep Name 1",
     "alias": "defaultRepName 1",
     "description": "Current active Rep 1 name"
    },
    {
     "label": "Default Rep Id 2",
     "alias": "defaultRepId 2",
     "description": ""
    },
    {
     "label": "Default Rep Pct 2",
     "alias": "defaultRepPct 2",
     "description": ""
    },
    {
     "label": "Default Rep Group 2",
     "alias": "defaultRepGroup 2",
     "description": ""
    },
    {
     "label": "Default Rep Name 2",
     "alias": "defaultRepName 2",
     "description": ""
    },
    {
     "label": "Default Rep Id 3",
     "alias": "defaultRepId 3",
     "description": ""
    },
    {
     "label": "Default Rep Pct 3",
     "alias": "defaultRepPct 3",
     "description": ""
    },
    {
     "label": "Default Rep Group 3",
     "alias": "defaultRepGroup 3",
     "description": ""
    },
    {
     "label": "Default Rep Name 3",
     "alias": "defaultRepName 3",
     "description": ""
    },
    {
     "label": "Default Rep Id 4",
     "alias": "defaultRepId 4",
     "description": ""
    },
    {
     "label": "Default Rep Pct 4",
     "alias": "defaultRepPct 4",
     "description": ""
    },
    {
     "label": "Default Rep Group 4",
     "alias": "defaultRepGroup 4",
     "description": ""
    },
    {
     "label": "Default Rep Name 4",
     "alias": "defaultRepName 4",
     "description": ""
    },
    {
     "label": "Default Inactive Ind",
     "alias": "defaultInactiveInd",
     "description": ""
    }
   ]
  },
  {
   "slug": "join-udf-descriptions",
   "title": "JOIN-UDF Descriptions",
   "description": "This dataset contains the needed fields so that you can get the UDF Descriptions for Picklist fields.",
   "type": "dataset",
   "category": "Other",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/join-udf-descriptions",
   "status": "working",
   "fields": [
    {
     "label": "UDF Key",
     "alias": "id",
     "description": "The UDF Identifier <UDF Identifier>*<UDF Type>*<UDF Position>"
    },
    {
     "label": "Udf Identifier",
     "alias": "UDFIdentifier",
     "description": "What data the UDFs are associated with. Here are the options: AR - Client AR UDFs - https://naviga-informer-docs.netlify.app/docs/informer/i"
    },
    {
     "label": "Udf Type",
     "alias": "UDFType",
     "description": "We are only concerned with PICKLIST and TEXT for this dataset. The full list is: PICKLIST DATE NUMERIC TEXT"
    },
    {
     "label": "Udf Position",
     "alias": "UDFPosition",
     "description": "This will be the position of the UDF. For example: UDF_PICKLIST_1 where 1 is the position."
    },
    {
     "label": "UDF Code",
     "alias": "udfCode",
     "description": "A code identifying the picklist or text value"
    },
    {
     "label": "UDF Code Desc",
     "alias": "udfCodeDes",
     "description": "The description of the UDF Code. This is what people will want to see."
    },
    {
     "label": "Full Udf Join Key",
     "alias": "fullUDFJoinKey",
     "description": ""
    }
   ]
  },
  {
   "slug": "metadata-dataset-dependencies",
   "title": "METADATA-Dataset Dependencies",
   "description": "Reveal Datasets and Ad Hoc Queries that are dependent on other Datasets or Datasources.",
   "type": "dataset",
   "category": "Informer Metadata",
   "datasources": [
    "Informer Metadata"
   ],
   "docUrl": "/docs/report-library/metadata-dataset-dependencies",
   "status": "complete",
   "fields": [
    {
     "label": "Base Id",
     "alias": "id",
     "description": "Source Dataset or Ad Hoc Query UUID."
    },
    {
     "label": "Base Name",
     "alias": "name",
     "description": "Source Dataset or Ad Hoc Query Name."
    },
    {
     "label": "Num Of Dependent Datasources",
     "alias": "numOfDependentDatasources",
     "description": "Number of dependent Datasources that the source query is dependent upon."
    },
    {
     "label": "Num Of Dependent Datasets",
     "alias": "numOfDependentDatasets",
     "description": "Number of dependent Datasets that the source query is dependent upon."
    },
    {
     "label": "Type",
     "alias": "type",
     "description": "Dataset or Ad Hoc Report"
    },
    {
     "label": "Link To Report",
     "alias": "LinkToReport",
     "description": "Clickable link to the source Dataset or Ad Hoc Report."
    },
    {
     "label": "Dependent Dataset Id",
     "alias": "joinedDatasetIds",
     "description": "The Dataset UUID that the source query is dependent upon. Each source query can have more than one dependency."
    },
    {
     "label": "Dependent Dataset Name",
     "alias": "dependentDatasetName",
     "description": "The Dataset Name that the source query is dependent upon. Each source query can have more than one dependency. This is the information pulle"
    },
    {
     "label": "Dependent Dataset Link",
     "alias": "dependentDatasetLink",
     "description": "Clickable link to the dependent Dataset."
    },
    {
     "label": "Dependent Datasource Names",
     "alias": "dependentDatasourceNames",
     "description": "Dependent Datasource Name"
    },
    {
     "label": "Flow",
     "alias": "flow",
     "description": "Array of Flow steps. Each flow step in the array is stored as an Object."
    }
   ]
  },
  {
   "slug": "metadata-job-run-history",
   "title": "METADATA-Job Run History",
   "description": "Historical data for jobs that have run",
   "type": "dataset",
   "category": "Informer Metadata",
   "datasources": [
    "Informer Metadata"
   ],
   "docUrl": "/docs/report-library/metadata-job-run-history",
   "status": "complete",
   "fields": [
    {
     "label": "Job Id",
     "alias": "jobId",
     "description": "Main Job Id"
    },
    {
     "label": "Job History Id",
     "alias": "id",
     "description": "History Job Id. Each job run gets a unique Id"
    },
    {
     "label": "Created At",
     "alias": "createdAt",
     "description": "Date the history record was created"
    },
    {
     "label": "Updated At",
     "alias": "updatedAt",
     "description": "Date the history record was updated. Each run gets update every minute or so. Most of these history records will not be for actively running"
    },
    {
     "label": "Success",
     "alias": "success",
     "description": "true = job finished successfully"
    },
    {
     "label": "Warnings",
     "alias": "warnings",
     "description": "Were there any warnings"
    },
    {
     "label": "Progress",
     "alias": "progress",
     "description": "JSON object showing each step of the job and the outcome. We are using the last entry to pull the error message if the job failed."
    },
    {
     "label": "Error Message",
     "alias": "errorMessage",
     "description": "Text error message if the job failed (Success = false)"
    }
   ]
  },
  {
   "slug": "metadata-job-status-v2",
   "title": "METADATA-Job Status V2",
   "description": "Status of Informer metadata refresh jobs.",
   "type": "dataset",
   "category": "Informer Metadata",
   "datasources": [
    "Informer Metadata"
   ],
   "docUrl": "/docs/report-library/metadata-job-status-v2",
   "status": "complete",
   "fields": [
    {
     "label": "Id",
     "alias": "id",
     "description": "Job identifier"
    },
    {
     "label": "Enabled",
     "alias": "enabled",
     "description": "Indicates if the job is set to run on a schedule."
    },
    {
     "label": "Name",
     "alias": "name",
     "description": "Name given to the Job"
    },
    {
     "label": "Next Run At",
     "alias": "nextRunAt",
     "description": "The Next Run Date and Time of the Job"
    },
    {
     "label": "Owner",
     "alias": "ownerId",
     "description": "The user who owns the job"
    },
    {
     "label": "Job History Updated At",
     "alias": "job_history_updatedAt",
     "description": "Date and Time field indicating when the Job was last updated. Usually will indicate when the job history run ended"
    },
    {
     "label": "Job History Progress",
     "alias": "job_history_progress",
     "description": "A JSON object that holds an array of results of the job."
    },
    {
     "label": "Job History Success",
     "alias": "job_history_success",
     "description": "Indicates if the job finished successfully true/false Boolean field"
    },
    {
     "label": "Job History Warnings",
     "alias": "job_history_warnings",
     "description": ""
    },
    {
     "label": "Heartbeat",
     "alias": "heartbeat",
     "description": "Date/Time field that indicates if the job is still running. If there is a Heartbeat then it is used to calculate duration. If there is no he"
    },
    {
     "label": "Job History Created At",
     "alias": "job_history_createdAt",
     "description": "Date/Time that the Job History row was created. Indicates when the Job started"
    },
    {
     "label": "Duration",
     "alias": "duration",
     "description": "Duration of Job run in Minutes"
    },
    {
     "label": "Lastupdatedate",
     "alias": "lastupdatedate",
     "description": "Date/Time that this job history record was updated"
    },
    {
     "label": "Job History Id",
     "alias": "job_history_id",
     "description": "Job History Id"
    },
    {
     "label": "Error Message",
     "alias": "errorMessage",
     "description": "Text error message if this job failed."
    }
   ]
  },
  {
   "slug": "metadata-jobs-average-run-time",
   "title": "METADATA-Jobs Average Run Time",
   "description": "Calculates average Job runtimes",
   "type": "dataset",
   "category": "Informer Metadata",
   "datasources": [
    "Informer Metadata"
   ],
   "docUrl": "/docs/report-library/metadata-jobs-average-run-time",
   "status": "complete",
   "fields": [
    {
     "label": "Owner",
     "alias": "ownerId",
     "description": "User who owns the Job"
    },
    {
     "label": "Id",
     "alias": "id",
     "description": "Job Id"
    },
    {
     "label": "Name",
     "alias": "name",
     "description": "Job Name"
    },
    {
     "label": "Interval",
     "alias": "interval",
     "description": "The actual CRON definition using Vixie-style (POSIX). Even if the user has chosen a predefined Interval Type like Hourly, a CRON definition "
    },
    {
     "label": "Interval Type",
     "alias": "intervalType",
     "description": "Informer Interval type:\\nMinutes, Hourly, Daily, Weekly, Monthly, Yearly or Custom"
    },
    {
     "label": "Total Run Count",
     "alias": "TotalRunCount",
     "description": "The total number of times that this Job was run. This is a field created by our aggregation run and is used to calculate the average runtime"
    },
    {
     "label": "Total Run Seconds",
     "alias": "TotalRunSeconds",
     "description": "The total runtime in seconds of all the job runs. This is a field created by our aggregation run and is used to calculate the average runtim"
    },
    {
     "label": "Last Run Date",
     "alias": "LastRunDate",
     "description": "Last run date of this Job"
    },
    {
     "label": "Enabled",
     "alias": "enabled",
     "description": "Is this job enabled if so, true"
    },
    {
     "label": "Total Successful Runs",
     "alias": "TotalSuccessfulRuns",
     "description": "Total number of successful runs"
    },
    {
     "label": "Timezone",
     "alias": "timezone",
     "description": ""
    },
    {
     "label": "Created At",
     "alias": "createdAt",
     "description": "Job's created date"
    },
    {
     "label": "Mean Run Seconds",
     "alias": "meanRunSeconds",
     "description": "The mathematical average calculated by dividing the total execution time across all runs by the run count. It offers a quick baseline of ove"
    },
    {
     "label": "Median Run Seconds",
     "alias": "medianRunSeconds",
     "description": "The middle execution time when all runs are arranged from fastest to slowest. Exactly half of all jobs complete faster than this mark, makin"
    },
    {
     "label": "Min Run Seconds",
     "alias": "minRunSeconds",
     "description": "The fastest run time in seconds"
    },
    {
     "label": "Max Run Seconds",
     "alias": "maxRunSeconds",
     "description": "The slowest run time in seconds"
    },
    {
     "label": "Pct25 Run Seconds",
     "alias": "pct25RunSeconds",
     "description": "The runtime threshold that 25% of jobs finish within, representing the faster quarter of executions. It marks the lower boundary of normal o"
    },
    {
     "label": "Pct75 Run Seconds",
     "alias": "pct75RunSeconds",
     "description": "The runtime threshold within which 75% of runs successfully complete. It marks the upper boundary of typical operational behavior. If a job "
    },
    {
     "label": "Pct90 Run Seconds",
     "alias": "pct90RunSeconds",
     "description": "The threshold under which 90% or 95% of all job runs finish. These metrics represent near-worst-case operational performance while filtering"
    },
    {
     "label": "Pct95 Run Seconds",
     "alias": "pct95RunSeconds",
     "description": "The threshold under which 90% or 95% of all job runs finish. These metrics represent near-worst-case operational performance while filtering"
    },
    {
     "label": "Variance Seconds",
     "alias": "varianceSeconds",
     "description": ""
    },
    {
     "label": "Std Dev Run Seconds",
     "alias": "stdDevRunSeconds",
     "description": "The square root of variance, measuring how far run times typically stray from the mean in actual seconds. A low value indicates that executi"
    },
    {
     "label": "Iqr Seconds",
     "alias": "iqrSeconds",
     "description": ""
    },
    {
     "label": "Mean Run Minutes",
     "alias": "meanRunMinutes",
     "description": ""
    },
    {
     "label": "Median Run Minutes",
     "alias": "medianRunMinutes",
     "description": ""
    },
    {
     "label": "Min Run Minutes",
     "alias": "minRunMinutes",
     "description": ""
    },
    {
     "label": "Max Run Minutes",
     "alias": "maxRunMinutes",
     "description": ""
    },
    {
     "label": "Pct25 Run Minutes",
     "alias": "pct25RunMinutes",
     "description": ""
    },
    {
     "label": "Pct75 Run Minutes",
     "alias": "pct75RunMinutes",
     "description": ""
    },
    {
     "label": "Pct90 Run Minutes",
     "alias": "pct90RunMinutes",
     "description": ""
    },
    {
     "label": "Pct95 Run Minutes",
     "alias": "pct95RunMinutes",
     "description": ""
    },
    {
     "label": "Variance Minutes",
     "alias": "varianceMinutes",
     "description": ""
    },
    {
     "label": "Iqr Minutes",
     "alias": "iqrMinutes",
     "description": ""
    },
    {
     "label": "Std Dev Run Minutes",
     "alias": "stdDevRunMinutes",
     "description": ""
    },
    {
     "label": "Last History Success",
     "alias": "lastHistorySuccess",
     "description": "Last run's success or failure flag"
    }
   ]
  },
  {
   "slug": "metadata-reports-dataset-ids-names",
   "title": "METADATA-Reports-Dataset Ids Names",
   "description": "Lists all of the Dataset and Ad Hoc Queries in the system",
   "type": "dataset",
   "category": "Informer Metadata",
   "datasources": [
    "Informer Metadata"
   ],
   "docUrl": "/docs/report-library/metadata-reports-dataset-ids-names",
   "status": "complete",
   "fields": [
    {
     "label": "Id",
     "alias": "id",
     "description": "Dataset or Ad Hoc Query UUID"
    },
    {
     "label": "Name",
     "alias": "name",
     "description": "Dataset or Ad Hoc Query Name"
    },
    {
     "label": "Type",
     "alias": "type",
     "description": "Ad hoc Query or Dataset"
    },
    {
     "label": "Owner",
     "alias": "principal_id",
     "description": "User who is marked as Owner"
    },
    {
     "label": "Created At",
     "alias": "createdAt",
     "description": "Date the object was created"
    },
    {
     "label": "Definition Updated At",
     "alias": "defnUpdatedAt",
     "description": "Date the query definition was updated last"
    },
    {
     "label": "Data Updated At",
     "alias": "dataset_dataUpdatedAt",
     "description": "Last time the Dataset was refreshed or the last time the Ad Hoc Query was run."
    },
    {
     "label": "Datasource Name",
     "alias": "datasource_name",
     "description": "The Datasource the object is using to get data."
    }
   ]
  },
  {
   "slug": "naviga-ad-internet-orders-actual-gl-split",
   "title": "NAVIGA-AD Internet Orders Actual GL Split",
   "description": "Returns GL Revenue allocation values by Sub Orders",
   "type": "query",
   "category": "Campaigns",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-ad-internet-orders-actual-gl-split",
   "status": "complete",
   "fields": [
    {
     "label": "Campaign ID",
     "alias": "campaignId",
     "description": "Campaign Identifier"
    },
    {
     "label": "GL Line ID",
     "alias": "glLineId",
     "description": "Added for testing/debugging, same as Line ID, but different granularity"
    },
    {
     "label": "Line ID",
     "alias": "id",
     "description": "Line Identifier"
    },
    {
     "label": "GL Comm Amt",
     "alias": "glCommAmt",
     "description": "(hidden) This is a MV/SV field that contains the breakouts of the total agency commission Line amount across the defined GLs."
    },
    {
     "label": "GL Comm Codes",
     "alias": "glCommCodes",
     "description": "(hidden) This is a MV/SV field that aligns with the GL Comm Amt to show the GL Code associated with the agency commission amount"
    },
    {
     "label": "GL Rev Codes",
     "alias": "glRevCodes",
     "description": "(hidden) This is a MV/SV field that aligns with the GL RevAmt to show the GL Code associated with the gross amount"
    },
    {
     "label": "GL Rev Amt",
     "alias": "glRevAmt",
     "description": "(hidden) This is a MV/SV field that contains the breakouts of the total gross Line amount across the defined GLs."
    },
    {
     "label": "Month Start Date",
     "alias": "monthStartDate",
     "description": "Month start date is the starting date for the sub order on a line. Lines can have one or more sub orders. For print ads, this is synonymous "
    },
    {
     "label": "Month Actual Amt",
     "alias": "monthActualAmt",
     "description": "(hidden) used in calculating the proper split of the GL Rev Amt and the GL Comm Amt for each sub order"
    },
    {
     "label": "Month Est Amt",
     "alias": "monthEstAmt",
     "description": "(hidden) used in calculating the proper split of the GL Rev Amt and the GL Comm Amt for each sub order"
    },
    {
     "label": "Proportional Spread",
     "alias": "proportionalSpread",
     "description": "(hidden) Used in calculating final GL Rev Amt values"
    },
    {
     "label": "AD Internet Campaigns Internet Campaign Type",
     "alias": "a_d_internet_campaigns_assoc_campaignType",
     "description": "Type of campaign M = Performance F = Flexible"
    },
    {
     "label": "Gross Line Local Revenue",
     "alias": "grossLineLocalRevenue",
     "description": "(hidden) calculated Gross line local revenue used in calculating the proper split of the GL Rev Amt and the GL Comm Amt for each sub order"
    },
    {
     "label": "Product ID",
     "alias": "webSiteId",
     "description": "Product Id"
    },
    {
     "label": "Product",
     "alias": "web_site_id_assoc_webPubName",
     "description": "Product Name/description"
    },
    {
     "label": "Proportion Gl Codes",
     "alias": "proportionGLCodes",
     "description": "Sub order GL Code"
    },
    {
     "label": "Proportional Comm Spread",
     "alias": "proportionalCommSpread",
     "description": "(hidden) Used in calculating final GL Comm Amt values"
    },
    {
     "label": "GL Comm Source",
     "alias": "glCommSource",
     "description": "(hidden) The rules that the GL Comm Split is using"
    },
    {
     "label": "Proportion Gl Comm Codes",
     "alias": "proportionGLCommCodes",
     "description": "Sub Order Agency Commission GL Codes"
    },
    {
     "label": "Proportion Gl Amounts",
     "alias": "proportionGLAmounts",
     "description": "Sub Order GL Gross Amount."
    },
    {
     "label": "Proportion Gl Comm Amounts",
     "alias": "proportionGLCommAmounts",
     "description": "Sub Order Agency Commission GL Amounts"
    },
    {
     "label": "GL Rev Source",
     "alias": "glRevSource",
     "description": "(hidden) The rules that the GL Split is using"
    },
    {
     "label": "Proportion Gl Source",
     "alias": "proportionGLSource",
     "description": "GL Rev Source rule"
    },
    {
     "label": "Proportion Gl Comm Source",
     "alias": "proportionGLCommSource",
     "description": "GL Comm Source rule"
    }
   ]
  },
  {
   "slug": "naviga-ad-internet-orders-starter-w-gl-revenue",
   "title": "NAVIGA-AD Internet Orders Starter W/ GL Revenue",
   "description": "Report splitting revenue into GL buckets based on GL overrides.",
   "type": "query",
   "category": "Campaigns",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-ad-internet-orders-starter-w-gl-revenue",
   "status": "complete",
   "fields": [
    {
     "label": "Ad Type ID",
     "alias": "adTypeId",
     "description": ""
    },
    {
     "label": "Campaign ID",
     "alias": "campaignId",
     "description": "Campaign Identifier"
    },
    {
     "label": "GL Type ID",
     "alias": "glTypeId",
     "description": ""
    },
    {
     "label": "Line ID",
     "alias": "id",
     "description": "Line Identifier. Campaigns will have multiple lines and lines will have multiple line details"
    },
    {
     "label": "Month Actual Amt",
     "alias": "monthActualAmt",
     "description": "Used to calculate the GL Net/Gross amounts."
    },
    {
     "label": "Month Est Amt",
     "alias": "monthEstAmt",
     "description": "Used to calculate the GL Net/Gross amounts."
    },
    {
     "label": "Month End Date",
     "alias": "monthEndDate",
     "description": "The ending date of the Order details record."
    },
    {
     "label": "Month Start Date",
     "alias": "monthStartDate",
     "description": "Can be considered the Issue date for a Print publication. The starting date of the Order details record."
    },
    {
     "label": "No Agy Comm Ind",
     "alias": "noAgyCommInd",
     "description": "Used to determine if Agency commission is to be applied."
    },
    {
     "label": "Product ID",
     "alias": "webSiteId",
     "description": "Product Identifier"
    },
    {
     "label": "Print Pub Ind",
     "alias": "web_site_id_assoc_printPubInd",
     "description": "Y = Print publication N = Digital Publication"
    },
    {
     "label": "Product",
     "alias": "web_site_id_assoc_webPubName",
     "description": "Product Name"
    },
    {
     "label": "Advertiser Id",
     "alias": "a_d_internet_campaigns_assoc_advId",
     "description": ""
    },
    {
     "label": "Campaign Date Entered",
     "alias": "a_d_internet_campaigns_assoc_dateEntered",
     "description": "Date that the campaign was entered into the system."
    },
    {
     "label": "Campaign Type",
     "alias": "a_d_internet_campaigns_assoc_campaignType",
     "description": "M = Performance Campaign F = Flexible Campaign"
    },
    {
     "label": "Campaign Status Code",
     "alias": "a_d_internet_campaigns_assoc_statusCode",
     "description": "Only these status' are included in results IS = Invoice Started CO = Confirmed R* = Reserved (can have multiple codes R1, R2, etc)"
    },
    {
     "label": "Advertiser Type ID",
     "alias": "a_d_internet_campaigns_assoc_advertiser_id_assoc_clientTypeId",
     "description": ""
    },
    {
     "label": "Advertiser Name",
     "alias": "a_d_internet_campaigns_assoc_advName",
     "description": ""
    },
    {
     "label": "Gross Line Local Amount",
     "alias": "grossLineLocalAmount",
     "description": "Total Gross Revenue (including Agency Commission) before GL percentage application."
    },
    {
     "label": "Net Line Local Amount",
     "alias": "netLineLocalAmount",
     "description": "Total Net Revenue (excluding Agency Commission) before GL percentage application."
    },
    {
     "label": "Real Gl Code",
     "alias": "RealGLCode",
     "description": "GL Code this Revenue is assigned to."
    },
    {
     "label": "Campaign Desc",
     "alias": "a_d_internet_campaigns_assoc_campaignDescConv",
     "description": ""
    },
    {
     "label": "Gl Percent",
     "alias": "glPercent",
     "description": "If the Line detail revenue is split across GL's this designates the percent allocated to this particular GL Code."
    },
    {
     "label": "Gl Net Revenue",
     "alias": "glNetRevenue",
     "description": "GL Revenue NOT including Agency commission."
    },
    {
     "label": "Gl Gross Revenue",
     "alias": "glGrossRevenue",
     "description": "GL Revenue including Agency commission."
    },
    {
     "label": "Gl Match Type",
     "alias": "GLMatchType",
     "description": "GLMatchType indicates how the GL configuration was selected: GL_TYPE_AND_CLIENT_TYPE = Both GL Type and Client Type matched. GL_TYPE_ONLY = "
    },
    {
     "label": "Month Unique ID",
     "alias": "monthUniqueId",
     "description": "Identifier using the Line Id with an appended .n This is the order details identifier. However be aware that it is not a record unique ident"
    }
   ]
  },
  {
   "slug": "naviga-ad-internet-orders-starter",
   "title": "NAVIGA-AD Internet Orders Starter",
   "description": "Basic campaign revenue report with Sales Reps",
   "type": "query",
   "category": "Campaigns",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-ad-internet-orders-starter",
   "status": "complete",
   "fields": [
    {
     "label": "Ad Type ID",
     "alias": "adTypeId",
     "description": ""
    },
    {
     "label": "Campaign ID",
     "alias": "campaignId",
     "description": "Campaign Identifier"
    },
    {
     "label": "Current Rep ID",
     "alias": "currentRepIds",
     "description": "Current Rep Identifier"
    },
    {
     "label": "Current Rep Pct",
     "alias": "currentRepPcts",
     "description": "Current Rep Percentage. There can be multiple reps on an order with each earning a different percent of the order towards commission."
    },
    {
     "label": "GL Type ID",
     "alias": "glTypeId",
     "description": ""
    },
    {
     "label": "Line ID",
     "alias": "id",
     "description": "Line Identifier. Campaigns will have multiple lines and lines will have multiple line details"
    },
    {
     "label": "Month Actual Amt",
     "alias": "monthActualAmt",
     "description": "Used to calculate the Net/Gross amounts"
    },
    {
     "label": "Month Est Amt",
     "alias": "monthEstAmt",
     "description": "Used to calculate the Net/Gross amounts."
    },
    {
     "label": "Month End Date",
     "alias": "monthEndDate",
     "description": "The ending date of the Order details record."
    },
    {
     "label": "Month Start Date",
     "alias": "monthStartDate",
     "description": "The starting date of the Order details record."
    },
    {
     "label": "No Agy Comm Ind",
     "alias": "noAgyCommInd",
     "description": "Can be considered the Issue date for a Print publication. The starting date of the Order details record."
    },
    {
     "label": "Product ID",
     "alias": "webSiteId",
     "description": "Product Identifier For a digital ad, this can be considered a Web Site ID. The location of the detail is in the AD Publications mapping."
    },
    {
     "label": "Print Pub Ind",
     "alias": "web_site_id_assoc_printPubInd",
     "description": "Y = Print publication N = Digital Publication"
    },
    {
     "label": "Product",
     "alias": "web_site_id_assoc_webPubName",
     "description": "Product Name"
    },
    {
     "label": "Advertiser Id",
     "alias": "a_d_internet_campaigns_assoc_advId",
     "description": ""
    },
    {
     "label": "Campaign Date Entered",
     "alias": "a_d_internet_campaigns_assoc_dateEntered",
     "description": "Date that the campaign was entered into the system."
    },
    {
     "label": "Campaign Type",
     "alias": "a_d_internet_campaigns_assoc_campaignType",
     "description": "M = Performance Campaign F = Flexible Campaign"
    },
    {
     "label": "Campaign Status Code",
     "alias": "a_d_internet_campaigns_assoc_statusCode",
     "description": "Only these status' are included in results IS = Invoice Started CO = Confirmed R* = Reserved (can have multiple codes R1, R2, etc)"
    },
    {
     "label": "Advertiser Type ID",
     "alias": "a_d_internet_campaigns_assoc_advertiser_id_assoc_clientTypeId",
     "description": ""
    },
    {
     "label": "Advertiser Name",
     "alias": "a_d_internet_campaigns_assoc_advName",
     "description": ""
    },
    {
     "label": "Gross Line Local Amount",
     "alias": "grossLineLocalAmount",
     "description": "Total Gross Revenue (including Agency Commission) in local currency"
    },
    {
     "label": "Gross Line Foreign Amount",
     "alias": "grossLineForeignAmount",
     "description": "Total Gross Foreign Revenue (including Agency Commission) in foreign currency"
    },
    {
     "label": "Net Line Foreign Amount",
     "alias": "netLineForeignAmount",
     "description": "Total Net Foreign Revenue (excluding Agency Commission) in foreign currency"
    },
    {
     "label": "Net Line Local Amount",
     "alias": "netLineLocalAmount",
     "description": "Total Net Revenue (excluding Agency Commission) in local currency"
    },
    {
     "label": "Net Rep Foreign Amount",
     "alias": "netRepForeignAmount",
     "description": "Total Net Foreign Revenue (excluding Agency Commission) in foreign currency and multiplied by the rep percentage"
    },
    {
     "label": "Net Rep Local Amount",
     "alias": "netRepLocalAmount",
     "description": "Total Net Revenue (excluding Agency Commission) in local currency and multiplied by the rep percentage"
    },
    {
     "label": "Cur Rep Name",
     "alias": "curr_ad_salesreps_assoc_repName",
     "description": "Current Rep Name"
    },
    {
     "label": "Campaign Desc",
     "alias": "a_d_internet_campaigns_assoc_campaignDescConv",
     "description": ""
    },
    {
     "label": "Agency Commission Percent",
     "alias": "a_d_internet_campaigns_assoc_commissionPct",
     "description": "Used to calculate Net and Gross Revenue. Indicates the agency commission percent"
    },
    {
     "label": "Currency Code",
     "alias": "a_d_internet_campaigns_assoc_currCode",
     "description": "What the foreign currency code is."
    },
    {
     "label": "Currency Exchange Rate",
     "alias": "a_d_internet_campaigns_assoc_currRate",
     "description": "Exchange rate for the foreign currency stored on the AD Internet Campaign mapping."
    }
   ]
  },
  {
   "slug": "naviga-ar-cash-receipts-register",
   "title": "NAVIGA-AR Cash Receipts Register",
   "description": "Payments report from AR Cash",
   "type": "query",
   "category": "AR and GL",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-ar-cash-receipts-register",
   "status": "complete",
   "fields": [
    {
     "label": "Client ID",
     "alias": "clientId",
     "description": ""
    },
    {
     "label": "Client Name",
     "alias": "clientName",
     "description": ""
    },
    {
     "label": "Payment ID",
     "alias": "checkNo",
     "description": "Payment Identifier. Called the Check No field in the mapping."
    },
    {
     "label": "Bank",
     "alias": "bankcode",
     "description": "Bank Code"
    },
    {
     "label": "Financial Period",
     "alias": "period",
     "description": "Financial Period"
    },
    {
     "label": "Payment Amount",
     "alias": "chkamt",
     "description": "Total amount of the Payment. Since we are also pulling in invoices that this payment was applied to, there could be multiple rows for the sa"
    },
    {
     "label": "Check Date",
     "alias": "checkdate",
     "description": ""
    },
    {
     "label": "Company",
     "alias": "company",
     "description": ""
    },
    {
     "label": "Invoice Number",
     "alias": "invno",
     "description": "Invoice Number. Link to AR Invoices ID field."
    },
    {
     "label": "Batch Number",
     "alias": "batchno",
     "description": ""
    },
    {
     "label": "Invoice Discount Amount",
     "alias": "invdiscamt",
     "description": ""
    },
    {
     "label": "Payment Balance",
     "alias": "checkbal",
     "description": "Unapplied payment."
    },
    {
     "label": "FC Payment Amount",
     "alias": "fcchkamt",
     "description": "Foreign currency payment amount. Only populated if payment in a foreign currency."
    },
    {
     "label": "FC Cash Disc",
     "alias": "fccshdisc",
     "description": "Foreign currency cash discount amount."
    },
    {
     "label": "FC Applied Amount",
     "alias": "fcpayamt",
     "description": "Foreign currency applied amount"
    },
    {
     "label": "Invoice Applied Date",
     "alias": "invPayDate",
     "description": "Date payment was applied to Invoice"
    },
    {
     "label": "Invoice Applied Amount",
     "alias": "invpayamt",
     "description": "Amount applied to the Invoice"
    },
    {
     "label": "Currency Code",
     "alias": "curCode",
     "description": ""
    },
    {
     "label": "Invoice Doc Type",
     "alias": "invoice_id_assoc_docType",
     "description": "I = Invoice C = Credit W = Write Off D = Debit"
    }
   ]
  },
  {
   "slug": "naviga-client-brand-reps",
   "title": "NAVIGA-Client Brand Reps",
   "description": "Brand focused client report.",
   "type": "dataset",
   "category": "Clients",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-client-brand-reps",
   "status": "complete",
   "fields": [
    {
     "label": "Advertiser ID",
     "alias": "clientId",
     "description": "Client ID from AD Brands mapping"
    },
    {
     "label": "Brand ID",
     "alias": "brandCode",
     "description": "Brand Identifier"
    },
    {
     "label": "Brand Name",
     "alias": "brandName",
     "description": ""
    },
    {
     "label": "Brand Product Rep Key",
     "alias": "brandProductRepKey",
     "description": "Calculated Brand Key for Joins ClientID*BrandID*ProductId"
    },
    {
     "label": "Brand Product Group Key",
     "alias": "brandRepKey",
     "description": "Calculated Brand Key for Joins ClientID*BrandID*ProductGroupId"
    },
    {
     "label": "Advertiser Name Id",
     "alias": "advertiser_assoc_nameId",
     "description": "Name ID from GEN Clients"
    },
    {
     "label": "Calced Brand Key",
     "alias": "calcedBrandKey",
     "description": "Calculated Brand Key for Joins ClientID*BrandID"
    },
    {
     "label": "Default Assign In Oe",
     "alias": "defaultAssignInOE",
     "description": "Brand Default Reps Assign in OE setting. If this is \"Y\" then all reps are assigned in Order Entry"
    },
    {
     "label": "Default Inactive Ind",
     "alias": "defaultInactiveInd",
     "description": "Indicates this set of reps is disabled"
    },
    {
     "label": "Default Rep Group 1",
     "alias": "defaultRepGroup 1",
     "description": "First Default Rep Group. There can be up to 4. We just pull the first one"
    },
    {
     "label": "Default Rep Id 1",
     "alias": "defaultRepId 1",
     "description": "First Default Rep Id. There can be up to 4. We just pull the first one"
    },
    {
     "label": "Default Rep Name 1",
     "alias": "defaultRepName 1",
     "description": "First Default Rep Name. There can be up to 4. We just pull the first one"
    },
    {
     "label": "Default Rep Pct 1",
     "alias": "defaultRepPct 1",
     "description": "First Default Rep Pct. There can be up to 4. We just pull the first one"
    },
    {
     "label": "Brand Product Assign In Oe",
     "alias": "brandProductAssignInOE",
     "description": "Brand Product Reps Assign in OE setting. If this is \"Y\" then all reps are assigned in Order Entry"
    },
    {
     "label": "Brand Product Inactive Ind",
     "alias": "brandProductInactiveInd",
     "description": "Indicates this set of brand product reps is disabled"
    },
    {
     "label": "Brand Product Rep Group 1",
     "alias": "brandProductRepGroup 1",
     "description": ""
    },
    {
     "label": "Brand Product Rep Id 1",
     "alias": "brandProductRepId 1",
     "description": ""
    },
    {
     "label": "Brand Product Rep Name 1",
     "alias": "brandProductRepName 1",
     "description": ""
    },
    {
     "label": "Brand Product Rep Pct 1",
     "alias": "brandProductRepPct 1",
     "description": ""
    },
    {
     "label": "Brand Product Group Inactive Ind",
     "alias": "brandProductGroupInactiveInd",
     "description": "Brand Product Group Reps Assign in OE setting. If this is \"Y\" then all reps are assigned in Order Entry"
    },
    {
     "label": "Brand Product Group Rep Group 1",
     "alias": "brandProductGroupRepGroup 1",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Id 1",
     "alias": "brandProductGroupRepId 1",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Name 1",
     "alias": "brandProductGroupRepName 1",
     "description": ""
    },
    {
     "label": "Brand Product Group Rep Pct 1",
     "alias": "brandProductGroupRepPct 1",
     "description": ""
    }
   ]
  },
  {
   "slug": "naviga-coa-calculation",
   "title": "Naviga-COA Calculation",
   "description": "Cash On Account (COA) grouped by Client",
   "type": "dataset",
   "category": "AR and GL",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-coa-calculation",
   "status": "complete",
   "fields": [
    {
     "label": "Client Id",
     "alias": "clientId",
     "description": ""
    },
    {
     "label": "True Coa Total",
     "alias": "trueCOA_Total",
     "description": "Final Aggregated value for a customer: Genuinely uncommitted cash available for use. This represents customer funds that are not tied to any"
    },
    {
     "label": "Whole Coa Total",
     "alias": "wholeCOA_Total",
     "description": "Total payment balances that have not yet been applied to invoices. This represents all cash received from customers that remains unallocated"
    },
    {
     "label": "Pre Pay Total",
     "alias": "PrePay_Total",
     "description": "Total Pre Pay amount calculated on each line and then aggregated to the client ----- Prepayment Amount = Total matched PP Amount - Total mat"
    },
    {
     "label": "Whole Coa",
     "alias": "wholeCOA",
     "description": "Detail Whole COA see Whole COA Total for details."
    },
    {
     "label": "Payments Total",
     "alias": "Payments_Total",
     "description": "Total of this client's payments"
    }
   ]
  },
  {
   "slug": "naviga-credit-card-transactions",
   "title": "NAVIGA-Credit Card Transactions",
   "description": "Credit Card Transaction Information",
   "type": "query",
   "category": "AR and GL",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-credit-card-transactions",
   "status": "complete",
   "fields": [
    {
     "label": "Decline Reason",
     "alias": "declineReason",
     "description": ""
    },
    {
     "label": "Authorization Code",
     "alias": "authorizationCode",
     "description": ""
    },
    {
     "label": "Card Holder Name",
     "alias": "cardHolderName",
     "description": "Name on the credit card"
    },
    {
     "label": "Payee Name ID",
     "alias": "payeeNameId",
     "description": "Customer ID of the client making payment"
    },
    {
     "label": "Payee Name",
     "alias": "payee_name_assoc_fullNameConv",
     "description": "Customer Name of the client making payment"
    },
    {
     "label": "Masked Credit Card Number",
     "alias": "extCreditCardNumber",
     "description": ""
    },
    {
     "label": "Create Date",
     "alias": "createDate",
     "description": "Date transaction created. Can be considered the Charge Date"
    },
    {
     "label": "Credit Card Type",
     "alias": "card_on_file_assoc_tknCreditCardType",
     "description": "If \"Checking\", then an ACH transaction otherwise type of card like VISA, MC, etc"
    },
    {
     "label": "Token Gateway Id",
     "alias": "card_on_file_assoc_tknGatewayId",
     "description": ""
    },
    {
     "label": "Charge Amount",
     "alias": "chargeAmount",
     "description": ""
    },
    {
     "label": "Expiry Month",
     "alias": "expiryMonth",
     "description": "Card expiration month"
    },
    {
     "label": "Expiry Year",
     "alias": "expiryYear",
     "description": "Card expiration year"
    },
    {
     "label": "Payee Type ID",
     "alias": "payee_name_assoc_client_assoc_clientTypeId",
     "description": ""
    },
    {
     "label": "Payee Type Desc",
     "alias": "payee_name_assoc_client_assoc_clientTypeDesc",
     "description": ""
    },
    {
     "label": "Autoclear Card on File ID",
     "alias": "payee_name_assoc_client_assoc_a_r_auth_cc_to_charge_assoc_cardOnFileId",
     "description": "Id found in this doc -> https://naviga-informer-docs.netlify.app/docs/informer/informer-mappings-gen-clients#auto-clear-balance"
    },
    {
     "label": "Contact Email Addresses",
     "alias": "payee_name_assoc_employees_assoc_emailAddresses",
     "description": "Employee/contact email addresses. If more than one, combined in a single comma delimited field"
    },
    {
     "label": "Create Time",
     "alias": "createTime",
     "description": ""
    },
    {
     "label": "Billing Post Code",
     "alias": "billingPostCode",
     "description": "Zipcode from the Credit Card Transaction."
    }
   ]
  },
  {
   "slug": "naviga-dimensions-example",
   "title": "NAVIGA-Dimensions Example",
   "description": "This report shows how you are able to get the dimensions from different types of campaigns.",
   "type": "query",
   "category": "Campaigns",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-dimensions-example",
   "status": "complete",
   "fields": [
    {
     "label": "X Value",
     "alias": "xValue",
     "description": "Can be the Width for certain types of campaigns"
    },
    {
     "label": "Y Value",
     "alias": "yValue",
     "description": "Can be the Height for certain types of campaigns"
    },
    {
     "label": "Campaign ID",
     "alias": "campaignId",
     "description": "Campaign Identifier"
    },
    {
     "label": "Dimensions",
     "alias": "dimensions",
     "description": "Used in determining where to get the Width and Height values."
    },
    {
     "label": "ratecard Size Height",
     "alias": "a_d_internet_ratecards_detail_assoc_a_d_internet_sizes_assoc_sizeHeight",
     "description": "Size Height field from AD Internet Ratecards Detail -> AD Internet Sizes"
    },
    {
     "label": "ratecard Size Width",
     "alias": "a_d_internet_ratecards_detail_assoc_a_d_internet_sizes_assoc_sizeWidth",
     "description": "Size Width field from AD Internet Ratecards Detail -> AD Internet Sizes"
    },
    {
     "label": "AD Internet Sizes Dimension Type",
     "alias": "a_d_internet_ratecards_detail_assoc_a_d_internet_sizes_assoc_dimensionType",
     "description": ""
    },
    {
     "label": "AD Internet Sizes Size Height",
     "alias": "a_d_internet_sizes_assoc_sizeHeight",
     "description": "Size Height field from AD Internet Sizes"
    },
    {
     "label": "AD Internet Sizes Size Width",
     "alias": "a_d_internet_sizes_assoc_sizeWidth",
     "description": "Size Width field from AD Internet Sizes"
    },
    {
     "label": "Line ID",
     "alias": "id",
     "description": "Line Identifier"
    },
    {
     "label": "AD Internet Ratecards Detail @ID",
     "alias": "a_d_internet_ratecards_detail_assoc_id",
     "description": ""
    },
    {
     "label": "Final Height",
     "alias": "finalHeight",
     "description": "Final Height value using the Powerscript to determine which fields to use."
    },
    {
     "label": "Final Width",
     "alias": "finalWidth",
     "description": "Final Width value using the Powerscript to determine which fields to use"
    },
    {
     "label": "Class Layout ID",
     "alias": "classLayoutId",
     "description": "Layout ID linking to AD Internet Layouts"
    },
    {
     "label": "Join Field",
     "alias": "joinField",
     "description": "AD Internet Layouts has a column width field that is MV. This join field is construction to join with the NAVIGA-Ad Internet Layouts Dataset"
    },
    {
     "label": "Ad Publication Dflt Layout ID",
     "alias": "web_site_id_assoc_dfltLayoutId",
     "description": "The AD Publications default Layout ID. It is used in the Join Field if the Class Layout ID in empty."
    }
   ]
  },
  {
   "slug": "naviga-gen-clients",
   "title": "NAVIGA-Gen Clients",
   "description": "Basic Client report",
   "type": "query",
   "category": "Clients",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-gen-clients",
   "status": "complete",
   "fields": [
    {
     "label": "Client Id",
     "alias": "nameId",
     "description": "Client Identifier. In database this is called the \"Name ID\" and is found in both the GEN Clients and GEN Company/Individual Names"
    },
    {
     "label": "Client Name",
     "alias": "new_name_assoc_fullName",
     "description": "Name of Client."
    },
    {
     "label": "Address Line 1",
     "alias": "new_name_assoc_a_d_preferred_address_assoc_addressLine1",
     "description": "Ad Preferred Address Line 1"
    },
    {
     "label": "Address Line 2",
     "alias": "new_name_assoc_a_d_preferred_address_assoc_addressLine2",
     "description": "Ad Preferred Address Line 2"
    },
    {
     "label": "Address Line 3",
     "alias": "new_name_assoc_a_d_preferred_address_assoc_addressLine3",
     "description": "Ad Preferred Address Line 3"
    },
    {
     "label": "State",
     "alias": "new_name_assoc_a_d_preferred_address_assoc_state",
     "description": "Ad Preferred State"
    },
    {
     "label": "City",
     "alias": "new_name_assoc_a_d_preferred_address_assoc_city",
     "description": "Ad Preferred City"
    },
    {
     "label": "Zip Code",
     "alias": "new_name_assoc_a_d_preferred_address_assoc_zipCode",
     "description": "Ad Preferred Zipcode"
    },
    {
     "label": "Account Date Opened",
     "alias": "acctOpened",
     "description": "Date the Client account was opened."
    },
    {
     "label": "Agency Ind",
     "alias": "agencyInd",
     "description": "Y = This client is an Agency N = Not an Agency"
    },
    {
     "label": "Active Ind",
     "alias": "active",
     "description": "Active Indicator on the GEN Clients mapping Y = This client is active N = Not active"
    },
    {
     "label": "Client Name Do Not Use Ind",
     "alias": "new_name_assoc_doNotUseInd",
     "description": "Do Not Use Indicator on the GEN Company/Individual Names mapping Y = Do NOT Use N = Can be Used"
    },
    {
     "label": "Brands",
     "alias": "brands",
     "description": "Multivalued fields showing all brands associated with this client."
    },
    {
     "label": "Credit Stop Indicator",
     "alias": "creditStop",
     "description": "Indicates if this clients credit is stopped Y = This client has credit stopped N = Credit is not stopped"
    },
    {
     "label": "Credit Stop Date",
     "alias": "crStopDate",
     "description": "Date the the credit was stopped"
    },
    {
     "label": "Credit Limit",
     "alias": "crLimit",
     "description": "Client credit limit"
    },
    {
     "label": "Client Name Specific Job Title",
     "alias": "new_name_assoc_specificJobTitle",
     "description": "Clients Job Title if applicable. These will only show up on Individual (Name Type = I) records."
    },
    {
     "label": "Client Type Desc",
     "alias": "clientTypeDesc",
     "description": ""
    },
    {
     "label": "AD Invoice Contact ID",
     "alias": "adInvoiceContactId",
     "description": ""
    },
    {
     "label": "Last Pay Amt",
     "alias": "lastPayAmt",
     "description": ""
    },
    {
     "label": "Stmt Email Contact ID",
     "alias": "stmtEmailContactId",
     "description": "Contact ID for contact email on Statement Details. See docs -> https://naviga-informer-docs.netlify.app/docs/informer/informer-mappings-gen-"
    },
    {
     "label": "Inv Email Contact ID",
     "alias": "invEmailContactId",
     "description": "Contact ID for contact email on Misc. Billing Details. See docs -> https://naviga-informer-docs.netlify.app/docs/informer/informer-mappings-"
    },
    {
     "label": "Confirmation Email Contact ID",
     "alias": "confEmailContactId",
     "description": "Contact ID for contact email on Contacts Emailed Confirmations. See docs -> https://naviga-informer-docs.netlify.app/docs/informer/informer-"
    },
    {
     "label": "Client Name Type Id",
     "alias": "client_name_assoc_nameTypeId",
     "description": "C = Advertiser I = Individual / Contact / Employee"
    },
    {
     "label": "Client Name Client Type",
     "alias": "client_name_assoc_client_assoc_clientType",
     "description": ""
    }
   ]
  },
  {
   "slug": "naviga-invoices-with-payments",
   "title": "NAVIGA-Invoices With Payments",
   "description": "Invoice report showing the payments that have been applied",
   "type": "query",
   "category": "AR and GL",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-invoices-with-payments",
   "status": "complete",
   "fields": [
    {
     "label": "Invoice ID",
     "alias": "id",
     "description": "Unique Invoice identifier"
    },
    {
     "label": "Amount",
     "alias": "invAmount",
     "description": "Amount of the Invoice"
    },
    {
     "label": "Balance",
     "alias": "invBalance",
     "description": "Balance left to be paid on the Invoice"
    },
    {
     "label": "Date Invoiced",
     "alias": "invoiceDate",
     "description": ""
    },
    {
     "label": "Tax Amount",
     "alias": "taxAmount",
     "description": "Tax to be levied against invoice"
    },
    {
     "label": "Client Id",
     "alias": "clientNo",
     "description": "Client Identifier. This is considered the Payer of the Invoice"
    },
    {
     "label": "Client Name",
     "alias": "clientName",
     "description": ""
    },
    {
     "label": "Batch Number",
     "alias": "batchNo",
     "description": ""
    },
    {
     "label": "Period",
     "alias": "period",
     "description": "Financial period that this invoice has been assigned to in the format of YYYY-MM"
    },
    {
     "label": "Date Entered",
     "alias": "entryDate",
     "description": "Date Invoice was entered"
    },
    {
     "label": "Payment Amount",
     "alias": "chkAmt",
     "description": "Amount of this payment applied to the invoice"
    },
    {
     "label": "Payment Applied Date",
     "alias": "applyDate",
     "description": "Date payment applied"
    },
    {
     "label": "Payment ID",
     "alias": "scash_assoc_checkNo",
     "description": "Payment Identifier"
    },
    {
     "label": "Total",
     "alias": "total",
     "description": "Invoice Amount + Tax Amount"
    },
    {
     "label": "Record Type",
     "alias": "recordType",
     "description": "Identifies the record as - Invoice - Credit - Debit - Write Off"
    },
    {
     "label": "Is Client Agency",
     "alias": "client_id_assoc_agencyInd",
     "description": "Y - Client is an Agency N - Client is NOT an Agency"
    }
   ]
  },
  {
   "slug": "naviga-rep-budgets-by-format",
   "title": "NAVIGA-Rep Budgets By Format",
   "description": "Rep Budgets by Format",
   "type": "query",
   "category": "Other",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-rep-budgets-by-format",
   "status": "complete",
   "fields": [
    {
     "label": "ID",
     "alias": "id",
     "description": "Budget Identifier Budget Year*Format*Rep ID"
    },
    {
     "label": "Month Name",
     "alias": "monthName",
     "description": ""
    },
    {
     "label": "Budget",
     "alias": "budget",
     "description": ""
    },
    {
     "label": "Forecast2",
     "alias": "forecast2",
     "description": ""
    },
    {
     "label": "Forecast1",
     "alias": "forecast1",
     "description": ""
    },
    {
     "label": "Rep ID",
     "alias": "repId",
     "description": ""
    },
    {
     "label": "Rep Name",
     "alias": "a_d_salesreps_assoc_repName",
     "description": ""
    },
    {
     "label": "Month",
     "alias": "month",
     "description": ""
    },
    {
     "label": "Month String",
     "alias": "monthString",
     "description": ""
    },
    {
     "label": "Budget Year",
     "alias": "budgetYear",
     "description": ""
    }
   ]
  },
  {
   "slug": "naviga-simple-aging-summary",
   "title": "NAVIGA-Simple Aging Summary",
   "description": "Simple Summary by Client Id Aging report.",
   "type": "query",
   "category": "AR and GL",
   "datasources": [
    "DEVDIGITAL"
   ],
   "docUrl": "/docs/report-library/naviga-simple-aging-summary",
   "status": "complete",
   "fields": [
    {
     "label": "Client Id",
     "alias": "client_id_assoc_new_name_assoc_nameId",
     "description": "Billing Client Id"
    },
    {
     "label": "Client Name",
     "alias": "client_id_assoc_new_name_assoc_companyName",
     "description": "Billing Client Name"
    },
    {
     "label": "ON CREDIT STOP",
     "alias": "client_id_assoc_creditStop",
     "description": "Y = On Credit Stop N = NOT on Credit Stop"
    },
    {
     "label": "Misc Inv Salesrep ID",
     "alias": "salesreps",
     "description": "Salesrep ID on the AR Invoices mapping. Multivalued field that is not normalized"
    },
    {
     "label": "Misc Inv Salesrep Name",
     "alias": "salesrep_id_assoc_repName",
     "description": "Salesrep Name for the Misc Inv Salesrep ID"
    },
    {
     "label": "Beginning Invoice Total",
     "alias": "InvoieAmountByClient_Total",
     "description": ""
    },
    {
     "label": "0-30",
     "alias": "a30_Total",
     "description": "30 day aging bucket"
    },
    {
     "label": "31-60",
     "alias": "a60_Total",
     "description": "60 day aging bucket"
    },
    {
     "label": "61-90",
     "alias": "a90_Total",
     "description": "90 day aging bucket"
    },
    {
     "label": "91-120",
     "alias": "a120_Total",
     "description": "120 day aging bucket"
    },
    {
     "label": "121+",
     "alias": "anext_Total",
     "description": ">120 day aging bucket"
    },
    {
     "label": "Invoice Balance Total",
     "alias": "ainvoiceBalance_Total",
     "description": "Client's aggregated Invoice Balance total based on invoices that still have a balance"
    },
    {
     "label": "COA",
     "alias": "aCOA_Total",
     "description": "Cash On Account for the client, pulled from Naviga-COA Calculation dataset"
    },
    {
     "label": "Difference",
     "alias": "invoicedifference",
     "description": "Dollar difference between total invoice amount and invoice balance"
    },
    {
     "label": "% Difference",
     "alias": "invoicePercentdifference",
     "description": "percentage difference between total invoice amount and invoice balance"
    },
    {
     "label": "Inv Del Method",
     "alias": "client_id_assoc_digitalInvDelivery",
     "description": "Invoice Delivery Method GEN Clients - Digital Inv Delivery <275> See docs -> https://naviga-informer-docs.netlify.app/docs/informer/informer"
    },
    {
     "label": "Client Client Type Desc",
     "alias": "client_id_assoc_clientTypeDesc",
     "description": ""
    },
    {
     "label": "Misc Inv Salesrep Primary Rep Group ID",
     "alias": "salesrep_id_assoc_primaryRepGroupId",
     "description": "Primary Rep Group associated with the Misc Inv Salesrep"
    },
    {
     "label": "Client Statement Ind",
     "alias": "client_id_assoc_statementInd",
     "description": "Flag on client under A/R Setup \"Generate Statements\". See docs -> https://naviga-informer-docs.netlify.app/docs/informer/informer-mappings-g"
    },
    {
     "label": "Client Stmt Delivery Method",
     "alias": "client_id_assoc_stmtDelMethod",
     "description": "GEN Clients STMT.DELIVERY.METHOD <259> See docs -> https://naviga-informer-docs.netlify.app/docs/informer/informer-mappings-gen-clients#deli"
    }
   ]
  }
 ]
};
