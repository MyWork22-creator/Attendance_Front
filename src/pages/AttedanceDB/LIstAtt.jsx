import React from 'react'
import PropTypes from 'prop-types'
import { alpha, TableSortLabel } from '@mui/material'
import Iconify from '../../components/iconify'
import {Box ,Paper,TableBody,TableCell,TableContainer,
    TableHead,TableRow,Table,TablePagination,Toolbar,Typography,
    IconButton
    } from '@mui/material'
import { visuallyHidden } from '@mui/utils';

const createData = (id,name,department,position,branch,shift,indate,checkin,checkout,atwork,overtime) =>{
    return {id,name,department,position,branch,shift,indate,checkin,checkout,atwork,overtime}
};
const rows = [
    createData(1,"Employee Name","Department","Position","Branch","Morning","1-2-2025","8:00 AM","5:00PM","8:OO Time","0:00"),
    createData(2,"Employee Name","Department","Position","Branch","Morning","1-2-2025","8:00 AM","5:00PM","8:OO Time","0:00"),
    createData(3,"Employee Name","Department","Position","Branch","Morning","1-2-2025","8:00 AM","5:00PM","8:OO Time","0:00"),
    createData(4,"Employee Name","Department","Position","Branch","Morning","1-2-2025","8:00 AM","5:00PM","8:OO Time","0:00"),
    createData(5,"Employee Name","Department","Position","Branch","Morning","1-2-2025","8:00 AM","5:00PM","8:OO Time","0:00"),
    createData(6,"Employee Name","Department","Position","Branch","Morning","1-2-2025","8:00 AM","5:00PM","8:OO Time","0:00"),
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
const getComparator = (order, orderBy) => {
  return order === 'desc'
  ? (a,b) => descendingComparator(a,b,orderBy)
  : (a,b) => -descendingComparator(a,b,orderBy);
}
const headCells =[
  {
      id:'no',
      numeric:false,
      disablePadding:true,
      label:'No'
  },
  {
      id:'employee',
      numeric:false,
      disablePadding:true,
      label:'Employee'
  },
  {
      id:'branch',
      numeric:false,
      disablePadding:true,
      label:'Branch'
  },
  {
      id:'shift',
      numeric:false,
      disablePadding:true,
      label:'Shift Type'
  },
  {
      id:'In Date',
      numeric:false,
      disablePadding:true,
      label:'Iin Date'
  },
  {
    id:'checkin',
    numeric:false,
    disablePadding:true,
    label:'Check In'
  },
  {
    id:'checkout',
    numeric:false,
    disablePadding:true,
    label:'Check Out'
  },
  {
    id:'At Work',
    numeric:false,
    disablePadding:true,
    label:'At Work'
  },
  {
    id:'Over Time',
    numeric:false,
    disablePadding:true,
    label:'Over Time'
  },
  {
      id:'Action',
      numeric:false,
      disablePadding:true,
      label:'Action'
  }
];
const EnhancedTableHead = (props) => {
  const {order,orderBy,onRequestSort} = props;
  const createSortHandler = (property) => (event) => {
      onRequestSort(event,property);
  }
  return(
      <TableHead>
          <TableRow sx={{height:55}}>
              {headCells.map((headCell) => (
                  <TableCell
                      key={headCell.id}
                      align={headCell.numeric ? 'left' : 'center'}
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
                          ):null}
                      </TableSortLabel>
                  </TableCell>
              ))}
          </TableRow>
      </TableHead>
  );
}
EnhancedTableHead.propTypes = {
  numSelected:PropTypes.number.isRequired,
  onRequestSort:PropTypes.func.isRequired,
  onSelectAllClick:PropTypes.func.isRequired,
  order:PropTypes.oneOf(['asc','desc']).isRequired,
  orderBy:PropTypes.string.isRequired,
  rowCount:PropTypes.number.isRequired
}
function EnhancedTableToolbar(props){
  const {numSelected} = props;
  return(
      <Toolbar 
         sx={[{
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          bgcolor:"#6D9F33"
         }
         ,numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
        }]}
      >
          <Box sx={{display:"flex",color:"white", alignItems:"center"}}>
              <Iconify icon="mdi:account-clock" width={40}/>
              <Typography sx={{flex: '1 1 100%',marginLeft:1}} variant='h6' id="tableTitle" component="div">
                  Attendance
              </Typography>
          </Box>
      </Toolbar>
  )
}
EnhancedTableToolbar.propTypes = {
  numSelected:PropTypes.number.isRequired
}
const LIstAtt = () => {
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
  const emptyRows =
      page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;
    
  const visibleRows = React.useMemo(
      () =>
      [...rows]
          .sort(getComparator(order, orderBy))
          .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
      [order, orderBy, page, rowsPerPage],
  );
return (
<>
<Box sx={{ width: '100%' }}>
  
  <Paper sx={{ width: '100%', mb: 2 }}>
      <TableContainer>
          <EnhancedTableToolbar/>
         <Table    
              sx={{ minWidth: 750}}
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
                              <TableCell align="left">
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
                                  {row.shift}
                              </TableCell>
                              <TableCell align="left">
                                  {row.indate}
                              </TableCell>
                              <TableCell align="left">
                                  {row.checkin}
                              </TableCell>
                              <TableCell align="left">
                                  {row.checkout}
                              </TableCell>
                              <TableCell align="left">
                                  {row.atwork}
                              </TableCell>
                              <TableCell align="left">
                                  {row.overtime}
                              </TableCell>
                              <TableCell align="center">
                                  {/* <IconButton sx={{color:"#3FA1F2"}}>
                                      <Iconify icon="material-symbols:edit" width={25}  />
                                  </IconButton> */}
                                  <IconButton sx={{color:"#f3626a"}}>
                                      <Iconify icon="material-symbols:delete" width={25}/>
                                  </IconButton>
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
</>
)
}

export default LIstAtt
