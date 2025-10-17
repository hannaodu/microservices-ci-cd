const AWS = require("aws-sdk");
const ecs = new AWS.ECS();
const cloudwatch = new AWS.CloudWatch();

exports.handler = async (event) => {
  try {
    // Analyze ECS service utilization
    const services = await ecs
      .listServices({ cluster: process.env.CLUSTER_NAME })
      .promise();

    for (const serviceArn of services.serviceArns) {
      const serviceName = serviceArn.split("/").pop();

      // Get CloudWatch metrics for CPU utilization
      const metrics = await cloudwatch
        .getMetricStatistics({
          Namespace: "AWS/ECS",
          MetricName: "CPUUtilization",
          Dimensions: [
            {
              Name: "ServiceName",
              Value: serviceName,
            },
            {
              Name: "ClusterName",
              Value: process.env.CLUSTER_NAME,
            },
          ],
          StartTime: new Date(Date.now() - 3600000), // Last hour
          EndTime: new Date(),
          Period: 300,
          Statistics: ["Average"],
        })
        .promise();

      // Calculate average utilization
      const avgUtilization =
        metrics.Datapoints.reduce((acc, point) => acc + point.Average, 0) /
        metrics.Datapoints.length;

      if (avgUtilization < 30) {
        console.log(
          `Service ${serviceName} is underutilized (${avgUtilization}%). Consider scaling down.`
        );
        // Implement scaling logic here
      } else if (avgUtilization > 70) {
        console.log(
          `Service ${serviceName} is overutilized (${avgUtilization}%). Consider scaling up.`
        );
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify("Cost optimization check completed"),
    };
  } catch (error) {
    console.error("Error in cost optimization:", error);
    throw error;
  }
};
