import React from 'react'
import PropTypes from 'prop-types'
import {alpha, Grid2, MenuItem, Tooltip} from '@mui/material'
import DashboardLayout from '../../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../../examples/Navbars/DashboardNavbar'
import { Box,Paper,TableBody,TableCell,IconButton,
  TableContainer,TableHead,TableRow,
  Table,TablePagination ,
  TableSortLabel,Toolbar,Typography,
  Checkbox,TextField} from '@mui/material'
import { NavLink } from 'react-router'
import { visuallyHidden } from '@mui/utils';
import Iconify from '../../../components/iconify';
import KAinput from '../../../components/KAinput';
const createData = (id,name,branch,department,position,LeaveType,StateDays,EndDays,RequestsDays,Status,CreatedBy,Comment)=>{
  return {id,name,branch,department,position,LeaveType,StateDays,EndDays,RequestsDays,Status,CreatedBy,Comment};
}
const rows = [
    createData(1, 'kang',"branch",'department','position',"Day off","10-2-2024","11-2-2025","1.0","Request","Employee Approve","Reason Leave"),
    createData(1, 'kang',"branch",'department','position',"Day off","10-2-2024","11-2-2025","1.0","Request","Employee Approve","Reason Leave"),
    createData(2, 'kang',"branch",'department','position',"Day off","10-2-2024","11-2-2025","1.0","Request","Employee Approve","Reason Leave"),
    createData(3, 'kang',"branch",'department','position',"Day off","10-2-2024","11-2-2025","1.0","Request","Employee Approve","Reason Leave"),
    createData(4, 'kang',"branch",'department','position',"Day off","10-2-2024","11-2-2025","1.0","Request","Employee Approve","Reason Leave"),
    createData(5, 'kang',"branch",'department','position',"Day off","10-2-2024","11-2-2025","1.0","Request","Employee Approve","Reason Leave"),
    createData(6, 'kang',"branch",'department','position',"Day off","10-2-2024","11-2-2025","1.0","Request","Employee Approve","Reason Leave"),
];

const headCells = [
    {
      id: 'name',
      numeric: false,
      disablePadding: true,
      label: 'Employee ',
    },
    {
      id: 'branch',
      numeric: true,
      disablePadding: false,
      label: 'Brnach',
    },
    {
        id:"leavetype",
        numeric:false,
        disablePadding:true,
        label:"Leave Type"
    },
    {
        id:"start",
        numeric:false,
        disablePadding:true,
        label:"Start Day"
    },
    {
        id:"end",
        numeric:false,
        disablePadding:true,
        label:"End Day"
    }
    ,
    {
        id:"requestdays",
        numeric:false,
        disablePadding:true,
        label:"Request Days"
    },
    {
        id:"status",
        numeric:false,
        disablePadding:true,
        label:"Status"
    },
    {
        id:"Comment",
        numeric:false,
        disablePadding:true,
        label:"Comment"
    },
    {
        id:"Actions",
        numeric:true,
        disablePadding:true,
        label:"Actions"
    }
];
function descendingComparator(a, b, orderBy) {
    if (b[orderBy] < a[orderBy]) {
      return -1;
    }
    if (b[orderBy] > a[orderBy]) {
      return 1;
    }
    return 0;
  }
function getComparator(order, orderBy) {
    return order === 'desc'
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
}
const EnhancedTableHead = (props) => {
    const { onSelectAllClick, order, orderBy, numSelected, rowCount, onRequestSort } =
    props;
const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };
  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{
              'aria-label': 'select all desserts',
            }}
          />
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'center' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
  }
  
EnhancedTableHead.propTypes = {
    numSelected: PropTypes.number.isRequired,
    onRequestSort: PropTypes.func.isRequired,
    onSelectAllClick: PropTypes.func.isRequired,
    order: PropTypes.oneOf(['asc', 'desc']).isRequired,
    orderBy: PropTypes.string.isRequired,
    rowCount: PropTypes.number.isRequired,
  };
  function EnhancedTableToolbar(props) {
    const { numSelected } = props;
    return (
      <Toolbar
        sx={[
          {
            pl: { sm: 2 },
            pr: { xs: 1, sm: 1 },
            bgcolor:"#6D9F33"
          },
          numSelected > 0 && {
            bgcolor: (theme) =>
              alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
          },
        ]}
      >
        {numSelected > 0 ? (
          <Typography
            sx={{ flex: '1 1 100%' }}
            color="inherit"
            variant="subtitle1"
            component="div"
          >
            {numSelected} selected
          </Typography>
        ) : (
          <Box sx={{display:"flex",color:"white", alignItems:"center"}}>
            <Iconify icon="material-symbols:groups" width={40}/>
            <Typography
            sx={{ flex: '1 1 100%',marginLeft:1}}
            variant="h6"
            id="tableTitle"
            component="div"
          >
            Employee Assign
          </Typography>
          </Box>
        )}
      </Toolbar>
    );
  }
  
EnhancedTableToolbar.propTypes = {
    numSelected: PropTypes.number.isRequired,
};
const ListData = () => {
    const [order, setOrder] = React.useState('asc');
    const [orderBy, setOrderBy] = React.useState('calories');
    const [page, setPage] = React.useState(0);
          // const [dense, setDense] = React.useState(false);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);
        
      
    const handleRequestSort = (event, property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };
        
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };
        
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };
    const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;
        
    const visibleRows = React.useMemo(
        () =>
        [...rows]
            .sort(getComparator(order, orderBy))
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
        [order, orderBy, page, rowsPerPage],
    );
  
    return (
        <Box sx={{ width: '100%' }}>
            <Paper sx={{ width: '100%', mb: 2 }}>
                <TableContainer>
                    <EnhancedTableToolbar/>
                        <Table    
                            sx={ { minWidth: 750}}
                            aria-labelledby="tableTitle"
                            //   size={dense ? 'small' : 'medium'}
                        >
                            <EnhancedTableHead    
                                order={order}
                                orderBy={orderBy}
                                onRequestSort={handleRequestSort}
                                rowCount={rows.length}
                            />
                            <TableBody >
                                {visibleRows.map((row, index) => {
                                    const labelId = `enhanced-table-checkbox-${index}`;
                                    return (
                                <TableRow
                                    hover
                                    tabIndex={-1}
                                    sx={{ cursor: 'pointer' }}
                                >
                                <TableCell component="th" id={labelId} scope="row" padding="2" >
                                    {row.id}
                                </TableCell>
                                <TableCell component="th" id={labelId} scope="row" padding="none">
                                    {row.name}
                                    <Typography sx={{ fontSize: "12px" ,color:"gray"}}>
                                        {row.department}
                                    </Typography>
                                    <Typography sx={{ fontSize: "12px" ,color:"gray"}}>
                                        {row.position}
                                    </Typography>
                                </TableCell>
                                <TableCell align="left">
                                    {row.branch}
                                </TableCell>
                                <TableCell align="left">
                                    {row.LeaveType}
                                </TableCell>
                                <TableCell align="center" >
                                    {row.StateDays} day
                                </TableCell>
                                <TableCell align="left">
                                    {row.EndDays}
                                </TableCell>
                                <TableCell align="left">
                                    {row.RequestsDays}
                                </TableCell>
                                <TableCell align="left">
                                    {row.Status}
                                </TableCell>
                                <TableCell align="left">
                                    {row.Comment}
                                </TableCell>
                                <TableCell align="center">
                                    <Tooltip title="Approve Leave">
                                        <IconButton sx={{color:"#3FA1F2"}}>
                                            <Iconify icon="material-symbols:task-alt" width={25}  />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Reject Leave">
                                    <IconButton sx={{color:"#f3626a"}}>
                                        <Iconify icon="material-symbols:do-not-disturb-on" width={25}/>
                                    </IconButton>
                                    </Tooltip>
                                </TableCell>
                                </TableRow>
                            );
                        })}
                        {emptyRows > 0 && (
                        <TableRow
                            style={{
                                //   height: (dense ? 33 : 53) * emptyRows,
                            }}>
                            <TableCell colSpan={6} />
                        </TableRow>
                    )}
                    </TableBody>
                </Table>
            </TableContainer>
         <TablePagination
           rowsPerPageOptions={[10, 50, 100]}
           component="div"
           count={rows.length}
           rowsPerPage={rowsPerPage}
           page={page}
           onPageChange={handleChangePage}
           onRowsPerPageChange={handleChangeRowsPerPage}
         />
       </Paper>
       {/* <FormControlLabel
         control={<Switch checked={dense} onChange={handleChangeDense} />}
         label="Dense padding"
       /> */}
</Box>
      
  )
}

export default ListData
